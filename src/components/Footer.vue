<template>
  <footer class="site-footer">
  
    <div class="donate-links">
      <a
        class="donate-link"
        href="https://venmo.com/u/aglassofwater"
        target="_blank"
        rel="noopener noreferrer"
        >Venmo: @aglassofwater</a
      >
      <span class="divider">|</span>
      <a
        class="donate-link"
        href="https://cash.app/$avglasss"
        target="_blank"
        rel="noopener noreferrer"
        >Cash App: $avglasss</a
      >
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
};
</script>

<style scoped>
.site-footer {
  margin-top: 2rem;
  padding: 1.5rem 1rem;
}

.blurb {
  font-size: clamp(0.85rem, 3vw, 1rem);
  max-width: 32rem;
  margin: 0 auto 0.75rem;
}

.donate-links {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-weight: bold;
}

.donate-link {
  color: inherit;
}

.divider {
  opacity: 0.6;
}
</style>
