import api from "../api";

export async function listPosts(params = {}) {
  const { data } = await api.get("/posts", { params });
  return data; // { total, items, limit, offset }
}
export async function getPost(slug) {
  const { data } = await api.get(`/posts/${slug}`);
  return data;
}
export async function createPost(payload) {
  const { data } = await api.post("/posts", payload);
  return data;
}
