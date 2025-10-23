import axios from "axios";

// Configuration de base pour l'API
const API_BASE_URL = "http://localhost:3000/api";

// Instance axios configurée
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Service pour les posts
export const postService = {
  // Récupérer tous les posts
  getAllPosts() {
    return apiClient.get("/posts");
  },

  // Créer un nouveau post
  createPost(postData) {
    return apiClient.post("/posts", {
      post: postData,
    });
  },

  // Récupérer un post par ID
  getPostById(id) {
    return apiClient.get(`/posts/${id}`);
  },

  // Mettre à jour un post
  updatePost(id, postData) {
    return apiClient.put(`/posts/${id}`, {
      post: postData,
    });
  },

  // Supprimer un post
  deletePost(id) {
    return apiClient.delete(`/posts/${id}`);
  },
};

export default apiClient;
