import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

// Get all posts
export const fetchPosts = async () => {
  const response = await api.get("/posts");
  return response.data;
};

// Get single post
export const fetchPostById = async (id) => {
  const response = await api.get(`/posts/${id}`);
  return response.data;
};
export const createPost = async (newPost) => {
  const response = await api.post("/posts", newPost);

  return response.data;
};

export const deletePost = async (id) => {
  const response = await api.delete(`/posts/${id}`);
  return response.data;
};

export default api;