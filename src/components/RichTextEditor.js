'use client';

import { useRef, useCallback, useState, useEffect } from 'react';

const ToolbarButton = ({ onClick, active, title, children }) => (
  <button
    type="button"
    onClick={onClick}
    onMouseDown={(e) => e.preventDefault()}
    title={title}
    className={`rte-toolbar-btn${active ? ' rte-toolbar-btn-active' : ''}`}
  >
    {children}
  </button>
);

const ToolbarDivider = () => <div className="rte-toolbar-divider" />;

export default function RichTextEditor({ value, onChange, placeholder }) {
  const editorRef = useRef(null);
  const [activeFormats, setActiveFormats] = useState({});
  const isInitialMount = useRef(true);

  // Set initial content
  useEffect(() => {
    if (isInitialMount.current && editorRef.current) {
      if (value) {
        editorRef.current.innerHTML = value;
      }
      isInitialMount.current = false;
    }
  }, [value]);

  const updateActiveFormats = useCallback(() => {
    const formats = {
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      strikeThrough: document.queryCommandState('strikeThrough'),
      insertUnorderedList: document.queryCommandState('insertUnorderedList'),
      insertOrderedList: document.queryCommandState('insertOrderedList'),
    };

    // Check block format
    const block = document.queryCommandValue('formatBlock');
    formats.h1 = block === 'h1';
    formats.h2 = block === 'h2';
    formats.h3 = block === 'h3';
    formats.blockquote = block === 'blockquote';

    setActiveFormats(formats);
  }, []);

  const execCommand = useCallback((command, value = null) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    updateActiveFormats();
    // Notify parent of change
    if (onChange && editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  }, [onChange, updateActiveFormats]);

  const handleFormat = useCallback((format) => {
    execCommand(format);
  }, [execCommand]);

  const handleBlock = useCallback((tag) => {
    const current = document.queryCommandValue('formatBlock');
    if (current === tag) {
      execCommand('formatBlock', 'p');
    } else {
      execCommand('formatBlock', tag);
    }
  }, [execCommand]);

  const handleInput = useCallback(() => {
    if (onChange && editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
    updateActiveFormats();
  }, [onChange, updateActiveFormats]);

  const handleKeyDown = useCallback((e) => {
    // Keyboard shortcuts
    if (e.ctrlKey || e.metaKey) {
      switch (e.key.toLowerCase()) {
        case 'b':
          e.preventDefault();
          handleFormat('bold');
          break;
        case 'i':
          e.preventDefault();
          handleFormat('italic');
          break;
        case 'u':
          e.preventDefault();
          handleFormat('underline');
          break;
      }
    }
    updateActiveFormats();
  }, [handleFormat, updateActiveFormats]);

  const sanitizeHtml = useCallback((html) => {
    // Create a temporary container to parse and clean the HTML
    const temp = document.createElement('div');
    temp.innerHTML = html;

    // Remove dangerous elements entirely
    const dangerous = temp.querySelectorAll('script, style, iframe, object, embed, form, input, textarea, select, meta, link');
    dangerous.forEach(el => el.remove());

    // Only allow safe tags, strip everything else but keep text
    const allowedTags = ['b', 'i', 'strong', 'em', 'u', 's', 'strike', 'h1', 'h2', 'h3', 'p', 'br', 'ul', 'ol', 'li', 'blockquote', 'a', 'div', 'span'];

    const cleanNode = (node) => {
      const children = Array.from(node.childNodes);
      children.forEach(child => {
        if (child.nodeType === 1) { // Element node
          const tag = child.tagName.toLowerCase();

          // Remove all inline styles and classes
          child.removeAttribute('style');
          child.removeAttribute('class');
          child.removeAttribute('id');

          // For links, keep only href
          if (tag === 'a') {
            const href = child.getAttribute('href');
            Array.from(child.attributes).forEach(attr => child.removeAttribute(attr.name));
            if (href) child.setAttribute('href', href);
          } else {
            // Remove all attributes from non-link elements
            Array.from(child.attributes).forEach(attr => child.removeAttribute(attr.name));
          }

          if (!allowedTags.includes(tag)) {
            // Replace disallowed tag with its content
            const fragment = document.createDocumentFragment();
            while (child.firstChild) {
              fragment.appendChild(child.firstChild);
            }
            node.replaceChild(fragment, child);
          } else {
            cleanNode(child);
          }
        }
      });
    };

    cleanNode(temp);
    return temp.innerHTML;
  }, []);

  // Convert markdown-style text to HTML
  const markdownToHtml = useCallback((text) => {
    const lines = text.split('\n');
    let html = '';
    let inList = false;
    let listType = '';

    const closePendingList = () => {
      if (inList) {
        html += listType === 'ul' ? '</ul>' : '</ol>';
        inList = false;
        listType = '';
      }
    };

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];

      // Skip empty lines — close any open list and add a break
      if (line.trim() === '') {
        closePendingList();
        html += '<br>';
        continue;
      }

      // Headings: ### h3, ## h2, # h1
      if (/^###\s+(.+)/.test(line)) {
        closePendingList();
        html += '<h3>' + line.replace(/^###\s+/, '') + '</h3>';
        continue;
      }
      if (/^##\s+(.+)/.test(line)) {
        closePendingList();
        html += '<h2>' + line.replace(/^##\s+/, '') + '</h2>';
        continue;
      }
      if (/^#\s+(.+)/.test(line)) {
        closePendingList();
        html += '<h1>' + line.replace(/^#\s+/, '') + '</h1>';
        continue;
      }

      // Blockquote
      if (/^>\s*(.*)/.test(line)) {
        closePendingList();
        const content = line.replace(/^>\s*/, '');
        html += '<blockquote>' + content + '</blockquote>';
        continue;
      }

      // Unordered list: - item or * item (but not ** bold **)
      if (/^[\-\•]\s+(.+)/.test(line)) {
        if (!inList || listType !== 'ul') {
          closePendingList();
          html += '<ul>';
          inList = true;
          listType = 'ul';
        }
        const content = line.replace(/^[\-\•]\s+/, '');
        html += '<li>' + content + '</li>';
        continue;
      }

      // Ordered list: 1. item, 2. item
      if (/^\d+[\.\)]\s+(.+)/.test(line)) {
        if (!inList || listType !== 'ol') {
          closePendingList();
          html += '<ol>';
          inList = true;
          listType = 'ol';
        }
        const content = line.replace(/^\d+[\.\)]\s+/, '');
        html += '<li>' + content + '</li>';
        continue;
      }

      // Regular paragraph
      closePendingList();
      html += '<p>' + line + '</p>';
    }

    closePendingList();

    // Inline formatting (apply after block-level processing)
    // Bold: **text** or __text__
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/__(.+?)__/g, '<strong>$1</strong>');
    // Bold: *text* (single asterisk — common in ChatGPT output)
    html = html.replace(/\*(.+?)\*/g, '<strong>$1</strong>');
    // Italic: _text_ (single underscore)
    html = html.replace(/(?<![a-zA-Z])_(.+?)_(?![a-zA-Z])/g, '<em>$1</em>');
    // Strikethrough: ~~text~~
    html = html.replace(/~~(.+?)~~/g, '<s>$1</s>');
    // Inline code: `text` → just bold it for visual distinction
    html = html.replace(/`(.+?)`/g, '<strong>$1</strong>');
    // Links: [text](url)
    html = html.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');

    return html;
  }, []);

  // Check if plain text contains markdown formatting
  const hasMarkdownSyntax = useCallback((text) => {
    return (
      /\*[^*\n]+\*/.test(text) ||             // *bold* or **bold**
      /^#{1,3}\s/m.test(text) ||               // # heading
      /^[\-\•]\s+/m.test(text) ||              // - list item
      /^\d+[\.\)]\s+/m.test(text) ||           // 1. numbered list
      /^>\s/m.test(text) ||                     // > blockquote
      /~~.+?~~/.test(text) ||                   // ~~strikethrough~~
      /\[.+?\]\(.+?\)/.test(text) ||           // [link](url)
      /__.+?__/.test(text)                      // __bold__
    );
  }, []);

  const handlePaste = useCallback((e) => {
    e.preventDefault();

    const htmlData = e.clipboardData.getData('text/html');
    const plainText = e.clipboardData.getData('text/plain');

    if (plainText && hasMarkdownSyntax(plainText)) {
      // Markdown detected in plain text — use markdown conversion
      // This is prioritized because sources like ChatGPT provide HTML
      // that wraps everything in <strong> tags, but their plain text
      // version has the correct markdown formatting intent
      const convertedHtml = markdownToHtml(plainText);
      document.execCommand('insertHTML', false, convertedHtml);
    } else if (htmlData) {
      // No markdown found — use HTML with sanitization
      const cleanHtml = sanitizeHtml(htmlData);
      document.execCommand('insertHTML', false, cleanHtml);
    } else {
      // Fallback to plain text
      document.execCommand('insertText', false, plainText || '');
    }

    // Notify parent of change
    if (onChange && editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  }, [sanitizeHtml, markdownToHtml, hasMarkdownSyntax, onChange]);

  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const savedSelectionRef = useRef(null);

  const insertLink = useCallback(() => {
    // Save selection before showing link input
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      savedSelectionRef.current = selection.getRangeAt(0).cloneRange();
    }
    setShowLinkInput(true);
    setLinkUrl('https://');
  }, []);

  const applyLink = useCallback(() => {
    if (linkUrl && linkUrl !== 'https://') {
      // Restore selection
      editorRef.current?.focus();
      if (savedSelectionRef.current) {
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(savedSelectionRef.current);
      }
      document.execCommand('createLink', false, linkUrl);
      updateActiveFormats();
      if (onChange && editorRef.current) {
        onChange(editorRef.current.innerHTML);
      }
    }
    setShowLinkInput(false);
    setLinkUrl('');
    savedSelectionRef.current = null;
    editorRef.current?.focus();
  }, [linkUrl, onChange, updateActiveFormats]);

  const cancelLink = useCallback(() => {
    setShowLinkInput(false);
    setLinkUrl('');
    // Restore focus and selection
    editorRef.current?.focus();
    if (savedSelectionRef.current) {
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(savedSelectionRef.current);
    }
    savedSelectionRef.current = null;
  }, []);

  const showPlaceholder = !value || value === '<br>' || value === '<p><br></p>' || value === '';

  return (
    <div className="rte-container">
      {/* Toolbar */}
      <div className="rte-toolbar">
        {/* Heading buttons */}
        <ToolbarButton
          onClick={() => handleBlock('h1')}
          active={activeFormats.h1}
          title="Heading 1"
        >
          <span className="rte-btn-text">H1</span>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => handleBlock('h2')}
          active={activeFormats.h2}
          title="Heading 2"
        >
          <span className="rte-btn-text">H2</span>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => handleBlock('h3')}
          active={activeFormats.h3}
          title="Heading 3"
        >
          <span className="rte-btn-text">H3</span>
        </ToolbarButton>

        <ToolbarDivider />

        {/* Inline formatting */}
        <ToolbarButton
          onClick={() => handleFormat('bold')}
          active={activeFormats.bold}
          title="Bold (Ctrl+B)"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
            <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
          </svg>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => handleFormat('italic')}
          active={activeFormats.italic}
          title="Italic (Ctrl+I)"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="4" x2="10" y2="4" />
            <line x1="14" y1="20" x2="5" y2="20" />
            <line x1="15" y1="4" x2="9" y2="20" />
          </svg>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => handleFormat('underline')}
          active={activeFormats.underline}
          title="Underline (Ctrl+U)"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3" />
            <line x1="4" y1="21" x2="20" y2="21" />
          </svg>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => handleFormat('strikeThrough')}
          active={activeFormats.strikeThrough}
          title="Strikethrough"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.3 4.9c-1.4-1.2-3.3-1.9-5.3-1.9-4 0-6 2.7-6 5 0 1.2.4 2.2 1 3" />
            <path d="M8.7 19.1c1.4 1.2 3.3 1.9 5.3 1.9 4 0 6-2.7 6-5 0-1.2-.4-2.2-1-3" />
            <line x1="4" y1="12" x2="20" y2="12" />
          </svg>
        </ToolbarButton>

        <ToolbarDivider />

        {/* Lists */}
        <ToolbarButton
          onClick={() => handleFormat('insertUnorderedList')}
          active={activeFormats.insertUnorderedList}
          title="Bullet List"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="9" y1="6" x2="20" y2="6" />
            <line x1="9" y1="12" x2="20" y2="12" />
            <line x1="9" y1="18" x2="20" y2="18" />
            <circle cx="4.5" cy="6" r="1" fill="currentColor" stroke="none" />
            <circle cx="4.5" cy="12" r="1" fill="currentColor" stroke="none" />
            <circle cx="4.5" cy="18" r="1" fill="currentColor" stroke="none" />
          </svg>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => handleFormat('insertOrderedList')}
          active={activeFormats.insertOrderedList}
          title="Numbered List"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="10" y1="6" x2="20" y2="6" />
            <line x1="10" y1="12" x2="20" y2="12" />
            <line x1="10" y1="18" x2="20" y2="18" />
            <text x="3" y="7.5" fontSize="7" fontWeight="bold" fill="currentColor" stroke="none" fontFamily="monospace">1</text>
            <text x="3" y="13.5" fontSize="7" fontWeight="bold" fill="currentColor" stroke="none" fontFamily="monospace">2</text>
            <text x="3" y="19.5" fontSize="7" fontWeight="bold" fill="currentColor" stroke="none" fontFamily="monospace">3</text>
          </svg>
        </ToolbarButton>

        <ToolbarDivider />

        {/* Block elements */}
        <ToolbarButton
          onClick={() => handleBlock('blockquote')}
          active={activeFormats.blockquote}
          title="Blockquote"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
            <path d="M10 8c-1.4 0-2.2.4-2.8 1.2C6.6 10 6.4 11 6.4 12.2c0 .6.1 1.2.4 1.8.3.6.8 1 1.4 1.4.6.4 1.4.6 2.2.6 1 0 1.8-.4 2.4-1 .6-.6 1-1.4 1-2.4 0-1-.4-1.8-1-2.4-.6-.6-1.4-1-2.4-1-.4 0-.8.1-1.2.2C9.6 8.6 9.8 8 10.4 7.4c.6-.6 1.2-1 2-1.2L12 5c-1.2.2-2.2.8-3 1.6-.8.8-1.2 1.8-1.2 3V10c.4-.2.8-.4 1.2-.4L10 8zm7.6 0c-1.4 0-2.2.4-2.8 1.2-.6.8-.8 1.8-.8 3 0 .6.1 1.2.4 1.8.3.6.8 1 1.4 1.4.6.4 1.4.6 2.2.6 1 0 1.8-.4 2.4-1 .6-.6 1-1.4 1-2.4 0-1-.4-1.8-1-2.4-.6-.6-1.4-1-2.4-1-.4 0-.8.1-1.2.2.2-.8.4-1.4 1-2 .6-.6 1.2-1 2-1.2L19.6 5c-1.2.2-2.2.8-3 1.6-.8.8-1.2 1.8-1.2 3V10c.4-.2.8-.4 1.2-.4L17.6 8z"/>
          </svg>
        </ToolbarButton>

        <ToolbarButton
          onClick={insertLink}
          active={showLinkInput}
          title="Insert Link"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        </ToolbarButton>

        <ToolbarDivider />

        {/* Clear formatting */}
        <ToolbarButton
          onClick={() => execCommand('removeFormat')}
          active={false}
          title="Clear Formatting"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16" />
            <path d="M10 4v6" />
            <path d="M7 20l10-10" />
            <path d="M17 20l-4-4" />
          </svg>
        </ToolbarButton>
      </div>

      {/* Inline Link Input */}
      {showLinkInput && (
        <div className="rte-link-bar">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: 'var(--text-lighter)' }}>
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          <input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                applyLink();
              } else if (e.key === 'Escape') {
                cancelLink();
              }
            }}
            placeholder="https://example.com"
            className="rte-link-input"
            autoFocus
          />
          <button type="button" onClick={applyLink} className="rte-link-btn rte-link-apply">
            Apply
          </button>
          <button type="button" onClick={cancelLink} className="rte-link-btn rte-link-cancel">
            Cancel
          </button>
        </div>
      )}

      {/* Editor area */}
      <div className="rte-editor-wrapper">
        {showPlaceholder && (
          <div className="rte-placeholder">{placeholder || 'Start writing...'}</div>
        )}
        <div
          ref={editorRef}
          className="rte-editor"
          contentEditable
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          onKeyUp={updateActiveFormats}
          onMouseUp={updateActiveFormats}
          onPaste={handlePaste}
          onFocus={updateActiveFormats}
          suppressContentEditableWarning
        />
      </div>
    </div>
  );
}

