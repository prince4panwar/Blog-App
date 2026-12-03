/**
 * Small formatting helpers shared by server and client components.
 * They only derive values from existing post data — no new fields.
 */

const WORDS_PER_MINUTE = 200;

export const getReadingTime = (content) => {
  const text = typeof content === "string" ? content.trim() : "";
  if (!text) return 1;
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};

export const formatDate = (value) => {
  if (!value) return "";

  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

export const getInitials = (name) => {
  if (!name || typeof name !== "string") return "L";
  const parts = name.trim().split(/[\s._-]+/).filter(Boolean);
  if (parts.length === 0) return "L";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

export const getDisplayName = (username) => {
  if (!username || typeof username !== "string") return "Anonymous";
  const trimmed = username.trim();
  if (!trimmed.includes("@")) return trimmed;
  return trimmed.split("@")[0].replace(/[._-]+/g, " ");
};

/**
 * Post documents come from Mongoose; turn them into plain objects that can
 * be handed to client components.
 */
export const serializePost = (post) => {
  if (!post) return null;

  return {
    _id: String(post._id),
    title: post.title || "Untitled story",
    desc: post.desc || "",
    img: post.img || post.image || "",
    content: post.content || "",
    username: post.username || "Anonymous",
    createdAt: post.createdAt
      ? new Date(post.createdAt).toISOString()
      : null,
  };
};
