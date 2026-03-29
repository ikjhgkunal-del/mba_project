import { db } from './firebase';
import { collection, doc, getDocs, getDoc, setDoc, updateDoc, increment, arrayUnion, query, orderBy, addDoc } from 'firebase/firestore';

// Timeout wrapper - fails fast instead of hanging for 30+ seconds
function withTimeout(promise, ms = 5000) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Firestore operation timed out')), ms)
    )
  ]);
}

// Get all dynamically created posts from Firestore (used in server components)
export async function getDynamicPosts() {
  try {
    const q = query(collection(db, 'posts'), orderBy('date', 'desc'));
    const snapshot = await withTimeout(getDocs(q));
    return snapshot.docs.map(docSnap => ({
      id: docSnap.id,
      ...docSnap.data()
    }));
  } catch (error) {
    console.warn("Firestore unavailable, skipping dynamic posts:", error.message);
    return [];
  }
}

// Create a new blog post in Firestore
export async function createPost(postData) {
  const postsRef = collection(db, 'posts');
  const now = new Date().toISOString();
  return await withTimeout(addDoc(postsRef, {
    ...postData,
    date: postData.date || now.split('T')[0],
    featured: postData.featured || false,
    createdAt: now
  }));
}

// ======= Engagement Features =======

// Get engagement data (views, likes, comments) for a post
export async function getEngagement(slug) {
  try {
    const docRef = doc(db, 'engagement', slug);
    const docSnap = await withTimeout(getDoc(docRef));
    if (docSnap.exists()) {
      return docSnap.data();
    }
  } catch (error) {
    console.warn("Could not fetch engagement:", error.message);
  }
  return { views: 0, likes: 0, comments: [] };
}

// Increment view count for a specific post
export async function incrementViews(slug) {
  try {
    const docRef = doc(db, 'engagement', slug);
    const docSnap = await withTimeout(getDoc(docRef));
    if (!docSnap.exists()) {
      await withTimeout(setDoc(docRef, { views: 1, likes: 0, comments: [] }));
    } else {
      await withTimeout(updateDoc(docRef, { views: increment(1) }));
    }
  } catch (error) {
    console.warn("Could not increment views:", error.message);
  }
}

// Increment like count for a specific post
export async function incrementLikes(slug) {
  try {
    const docRef = doc(db, 'engagement', slug);
    const docSnap = await withTimeout(getDoc(docRef));
    if (!docSnap.exists()) {
      await withTimeout(setDoc(docRef, { views: 0, likes: 1, comments: [] }));
    } else {
      await withTimeout(updateDoc(docRef, { likes: increment(1) }));
    }
  } catch (error) {
    console.warn("Could not increment likes:", error.message);
  }
}

// Add a comment to a specific post (no login required)
export async function addComment(slug, comment) {
  try {
    const docRef = doc(db, 'engagement', slug);
    const docSnap = await withTimeout(getDoc(docRef));
    if (!docSnap.exists()) {
      await withTimeout(setDoc(docRef, { views: 0, likes: 0, comments: [comment] }));
    } else {
      await withTimeout(updateDoc(docRef, { comments: arrayUnion(comment) }));
    }
  } catch (error) {
    console.warn("Could not add comment:", error.message);
  }
}
