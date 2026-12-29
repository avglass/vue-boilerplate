<template>
<div class="app" id="app">
  <div class="border">
    <router-view />
  </div>
  <audio ref="bgAudio" :src="song" loop></audio>
</div>
</template>

<script>
import song from "@/assets/audio/i-bet-on-losing-dogs.mp3";

export default {
  name: "App",
  data() {
    return {
      song,
    };
  },
  computed: {
    isMusicPlaying() {
      return this.$store.state.isMusicPlaying;
    },
  },
  watch: {
    isMusicPlaying(playing) {
      const audio = this.$refs.bgAudio;
      if (playing) {
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    },
  },
  mounted() {
    this.$refs.bgAudio
      .play()
      .then(() => {
        this.$store.commit("setMusicPlaying", true);
      })
      .catch(() => {
        // browsers block autoplay with sound until the user interacts with the page,
        // so start it on the very first interaction anywhere instead
        document.addEventListener("click", this.resumeOnInteraction, {
          once: true,
        });
        document.addEventListener("keydown", this.resumeOnInteraction, {
          once: true,
        });
      });
  },
  beforeDestroy() {
    document.removeEventListener("click", this.resumeOnInteraction);
    document.removeEventListener("keydown", this.resumeOnInteraction);
  },
  methods: {
    resumeOnInteraction() {
      if (!this.isMusicPlaying) {
        this.$refs.bgAudio
          .play()
          .then(() => {
            this.$store.commit("setMusicPlaying", true);
          })
          .catch(() => {});
      }
    },
  },
};
</script>

<style scoped>
.app {
  min-height: 100vh;
  background: #8B6D87;
  padding: 0 clamp(0px, 1vw, 100px);
  color: #FFF;
}
.border {
  border-width: clamp(20px, 8vw, 80px);
  border-style: solid;
  border-color: transparent;
  border-image: url('https://hillhouse.neocities.org/materials/borders/images/lace-white.png') 64 round;
}
</style>

