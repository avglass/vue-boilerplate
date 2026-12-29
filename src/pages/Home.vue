<template>
  <div class="home">
    <Navbar />
    <h1 class="title"> the gays are not okay. </h1>

    <button
      type="button"
      class="sad-cat-button"
      :aria-pressed="isMusicPlaying"
      aria-label="Toggle background music"
      @click="toggleMusic"
    >
      <img
        class="sad-cat"
        :class="{ 'sad-cat--pop': isAnimating }"
        src="@/assets/img/IMG_3051.jpg"
        alt="cat"
        @animationend="isAnimating = false"
      />
    </button>
  </div>
</template>

<script>
import Navbar from "@/components/Navbar.vue";
import Footer from "@/components/Footer.vue";

export default {
  name: "Home",
  components: {
    Navbar,
    Footer,
  },
  data() {
    return {
      isAnimating: false,
    };
  },
  computed: {
    isMusicPlaying() {
      return this.$store.state.isMusicPlaying;
    },
  },
  methods: {
    toggleMusic() {
      this.$store.commit("setMusicPlaying", !this.isMusicPlaying);
      this.isAnimating = true;
    },
  },
};
</script>

<style scoped>
.title {
  font-size: clamp(1.5rem, 6vw, 2.5rem);
  padding: 0 1rem;
}

.sad-cat-button {
  display: block;
  margin: 1.5rem auto 30px;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
}

.sad-cat-button:active .sad-cat {
  transform: scale(0.92);
}

.sad-cat {
  display: block;
  max-width: 90%;
  width: auto;
  height: auto;
  max-height: min(300px, 45vw);
  margin: 0 auto;
  transition: transform 100ms ease;
}

.sad-cat--pop {
  animation: cat-pop 260ms ease;
}

@keyframes cat-pop {
  0% {
    transform: scale(1);
  }
  40% {
    transform: scale(0.85);
  }
  70% {
    transform: scale(1.08);
  }
  100% {
    transform: scale(1);
  }
}
</style>
