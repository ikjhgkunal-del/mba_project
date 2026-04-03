'use client';

export default function TeamPhoto({ name, photo }) {
  return (
    <div className="team-avatar">
      <img
        src={photo}
        alt={name}
        onError={(e) => {
          e.target.style.display = 'none';
          e.target.parentElement.style.background = 'var(--text)';
          e.target.parentElement.style.color = 'var(--bg)';
          e.target.parentElement.style.fontSize = '1.5rem';
          e.target.parentElement.textContent = name.split(' ').map(n => n[0]).join('');
        }}
      />
    </div>
  );
}
