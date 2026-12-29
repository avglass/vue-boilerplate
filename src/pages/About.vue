<template>
  <div class="about">
    <Navbar />
    <p>Pay up, or face the claws.</p>

    <Footer />
  </div>
</template>

<script>
import Navbar from "@/components/Navbar.vue";
import Footer from "@/components/Footer.vue";

export default {
  name: "About",
  components: {
    Navbar,
    Footer,
  },
};
</script>
<style scoped>

p{
  padding: 10px 0;
}
</style>
