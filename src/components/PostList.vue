<template>
  <div class="mt-8">
    <h2 class="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
      <span>📚</span>
      Articles récents
      <span
        class="ml-auto bg-slate-700 text-blue-400 px-3 py-1 rounded-full text-sm font-medium"
      >
        {{ posts.length }}
      </span>
    </h2>

    <!-- Loading -->
    <div
      v-if="loading"
      class="bg-slate-800 rounded-lg p-12 text-center border border-slate-700"
    >
      <div
        class="inline-block w-12 h-12 border-4 border-slate-600 border-t-blue-500 rounded-full animate-spin mb-4"
      ></div>
      <p class="text-slate-400">Chargement des posts...</p>
    </div>

    <!-- Error -->
    <div
      v-else-if="error"
      class="bg-red-900/30 border border-red-700 text-red-300 rounded-lg p-4 flex items-start gap-3"
    >
      <span class="text-2xl">⚠️</span>
      <span>{{ error }}</span>
    </div>

    <!-- Empty state -->
    <div
      v-else-if="posts.length === 0"
      class="bg-slate-800 rounded-lg p-12 text-center border border-slate-700"
    >
      <div class="text-6xl mb-4">📭</div>
      <p class="text-slate-300 text-lg mb-2">Aucun post pour le moment</p>
      <p class="text-slate-500">Créez votre premier article !</p>
    </div>

    <!-- Posts list -->
    <div v-else class="space-y-4">
      <article
        v-for="post in posts"
        :key="post.id"
        class="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-blue-500/50 transition-all duration-200"
      >
        <h3 class="text-xl font-semibold text-white mb-3">{{ post.title }}</h3>
        <p class="text-slate-300 leading-relaxed">{{ post.content }}</p>
        <div class="mt-4 pt-4 border-t border-slate-700">
          <span class="text-sm text-slate-500"
            >📅 {{ formatRelativeTime(post.created_at) }}</span
          >
        </div>
      </article>
    </div>
  </div>
</template>

<script>
export default {
  name: "PostList",

  props: {
    posts: {
      type: Array,
      required: true,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
    error: {
      type: String,
      default: null,
    },
  },

  methods: {
    formatRelativeTime(dateString) {
      const now = new Date();
      const past = new Date(dateString);
      const diffInSeconds = Math.floor((now - past) / 1000);

      const intervals = [
        { label: "an", seconds: 31536000 },
        { label: "mois", seconds: 2592000 },
        { label: "jour", seconds: 86400 },
        { label: "heure", seconds: 3600 },
        { label: "minute", seconds: 60 },
        { label: "seconde", seconds: 1 },
      ];

      for (const interval of intervals) {
        const count = Math.floor(diffInSeconds / interval.seconds);
        if (count >= 1) {
          return `il y a ${count} ${interval.label}${count > 1 ? "s" : ""}`;
        }
      }
      return "à l'instant";
    },
  },
};
</script>
