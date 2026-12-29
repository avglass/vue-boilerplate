<template>
<div class="app" id="app">
  <div class="border">
    <router-view />
  </div>
</div>
</template>


<style scoped>
.app {
  min-height: 100vh;
  background: #8B6D87;
  padding: 0 clamp(0px, 1vw, 100px);
  color: #FFF;
}
.border {
  min-height: 100vh;
  border-width: clamp(20px, 8vw, 80px);
  border-style: solid;
  border-color: transparent;
  border-image: url('https://hillhouse.neocities.org/materials/borders/images/lace-white.png') 64 round;
}
</style>

