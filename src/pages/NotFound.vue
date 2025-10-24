<template>
  <div class="not-found">
    <h1>404</h1>
    <p> The page you’re looking for doesn’t exist.</p>
    <RouterLink to="/" class="back-home">Go Home</RouterLink>
  </div>
</template>

<style lang="scss">
@import '../assets/styles/main.scss';

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: $white-color;
  color: $gray-color;

}
</style>