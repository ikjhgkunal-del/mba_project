export const siteConfig = {
  name: "Spill The Insights",
  tagline: "Insights on Digital Marketing, Business & Innovation",
  description:
    "A blog exploring the latest trends in digital marketing, business strategy, and technological innovation. Created by MBA students passionate about the digital future.",
  url: "https://the-digital-edge.vercel.app",
};

export const teamMembers = [
  {
    name: "Shweta kushwaha",
    photo: "/team/member1.jpg",
  },
  {
    name: "Ajay Adhikari",
    photo: "/team/member2.jpg",
  },
  {
    name: "Pridhi Taxali",
    photo: "/team/member3.jpg",
  },
  {
    name: "Ashutosh Singh",
    photo: "/team/member4.jpg",
  },
  {
    name: "Simran Pawar",
    photo: "/team/member5.jpg",
  },
];

// Hardcoded posts removed — only dynamic (Firestore) posts are used now
export const posts = [];

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}

export function getPostsByCategory(category) {
  return posts.filter((post) => post.category === category);
}

export function getFeaturedPosts() {
  return posts.filter((post) => post.featured);
}

export function getAllCategories() {
  return [...new Set(posts.map((post) => post.category))];
}

export function getRecentPosts(count = 5) {
  return [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, count);
}
