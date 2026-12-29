<template>
  <div class="about">
    <Navbar />
    <p>If you were given this URL, you've offended me, and I will be seeking financial reparations. </p>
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
