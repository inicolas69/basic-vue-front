<template>
  <div class="bg-slate-800 rounded-lg p-6 mb-8 border border-slate-700">
    <h2 class="text-2xl font-semibold text-white mb-6">
      ✍️ Créer un nouveau post
    </h2>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label
          for="title"
          class="block text-sm font-medium text-slate-300 mb-2"
        >
          Titre
        </label>
        <input
          type="text"
          id="title"
          v-model="formData.title"
          required
          placeholder="Entrez le titre de votre post"
          class="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
      </div>

      <div>
        <label
          for="content"
          class="block text-sm font-medium text-slate-300 mb-2"
        >
          Contenu
        </label>
        <textarea
          id="content"
          v-model="formData.content"
          required
          rows="4"
          placeholder="Écrivez votre contenu ici..."
          class="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium py-3 px-4 rounded-lg transition duration-200"
      >
        {{ isSubmitting ? "⏳ Envoi en cours..." : "📤 Créer le post" }}
      </button>
    </form>

    <!-- Message de succès/erreur -->
    <div
      v-if="message"
      :class="[
        'mt-4 p-4 rounded-lg font-medium transition-all',
        messageType === 'success'
          ? 'bg-green-900/50 text-green-300 border border-green-700'
          : 'bg-red-900/50 text-red-300 border border-red-700',
      ]"
    >
      {{ message }}
    </div>
  </div>
</template>

<script>
import { postService } from "../services/api";

export default {
  name: "PostForm",

  data() {
    return {
      formData: {
        title: "",
        content: "",
      },
      isSubmitting: false,
      message: "",
      messageType: "", // 'success' ou 'error'
    };
  },

  methods: {
    async handleSubmit() {
      this.isSubmitting = true;
      this.message = "";

      try {
        const response = await postService.createPost(this.formData);

        // Émettre un événement pour informer le parent
        this.$emit("post-created", response.data);

        // Réinitialiser le formulaire
        this.formData.title = "";
        this.formData.content = "";

        // Afficher un message de succès
        this.showMessage("Post créé avec succès!", "success");
      } catch (error) {
        console.error("Erreur lors de la création:", error);
        this.showMessage("Erreur lors de la création du post.", "error");
      } finally {
        this.isSubmitting = false;
      }
    },

    showMessage(text, type) {
      this.message = text;
      this.messageType = type;

      // Effacer le message après 3 secondes
      setTimeout(() => {
        this.message = "";
      }, 3000);
    },
  },
};
</script>
