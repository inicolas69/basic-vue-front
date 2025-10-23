<template>
  <div class="min-h-screen bg-slate-900">
    <!-- Header -->
    <header class="bg-slate-800 border-b border-slate-700 rounded-lg">
      <div class="max-w-4xl mx-auto px-6 py-8">
        <h1 class="text-3xl font-bold text-white mb-2">📝 Mon Blog</h1>
        <p class="text-slate-400">Partagez vos idées avec le monde</p>
      </div>
    </header>

    <!-- Container -->
    <main class="max-w-4xl mx-auto px-6 py-8">
      <!-- Composant formulaire -->
      <PostForm @post-created="handlePostCreated" />

      <!-- Composant liste -->
      <PostList :posts="posts" :loading="loading" :error="error" />
    </main>
  </div>
</template>

<script>
import PostForm from "./components/PostForm.vue";
import PostList from "./components/PostList.vue";
import { postService } from "./services/api";

export default {
  name: "App",

  components: {
    PostForm,
    PostList,
  },

  data() {
    return {
      posts: [],
      loading: false,
      error: null,
    };
  },

  mounted() {
    this.fetchPosts();
  },

  methods: {
    async fetchPosts() {
      this.loading = true;
      this.error = null;

      try {
        const response = await postService.getAllPosts();
        this.posts = response.data;
      } catch (error) {
        console.error("Erreur lors du chargement des posts:", error);
        this.error = "Impossible de charger les posts. Veuillez réessayer.";
      } finally {
        this.loading = false;
      }
    },

    handlePostCreated(newPost) {
      // Ajouter le nouveau post en haut de la liste
      this.posts.unshift(newPost);
    },
  },
};
</script>
