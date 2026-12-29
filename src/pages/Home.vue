<template>
  <div class="home">
    <Navbar />
    <h1 class="title">the gays are not okay :( </h1>

    <img class="sad-cat" src="@/assets/img/IMG_3051.jpg" alt="cat" />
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
};
</script>

<style scoped>
.title {
  font-size: clamp(1.5rem, 6vw, 2.5rem);
  padding: 0 1rem;
}

.sad-cat {
  display: block;
  max-width: 90%;
  width: auto;
  height: auto;
  max-height: min(300px, 45vw);
  margin: 1.5rem auto 30px;
}
</style>
