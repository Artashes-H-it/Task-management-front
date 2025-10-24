
<script setup>
import BaseButton from "./ui/BaseButton.vue";
import router from "../router/index.js";
import { isAuthenticated, logoutUser, userEmail } from "../utils/utils.js";

const goToLogin = () => {
  router.push({ name: "login" });
};

const handleLogout = () => {
  logoutUser();
};
</script>

<template>
  <header class="header">
    <div>
      Task management
    </div>
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/about">About</router-link>
      <router-link v-if="isAuthenticated" to="/tasks">Tasks</router-link>
    </nav>
    <div class="header-right">
      {{ userEmail}}
      <BaseButton v-if="!isAuthenticated" @click="goToLogin">Login</BaseButton>
      <BaseButton v-if="isAuthenticated" @click="handleLogout">Logout</BaseButton>
    </div>
  </header>
</template>

<style lang="scss" scoped>
@import '../assets/styles/main.scss';

.header {
  @include flex-space-between;
  width: 100%;
  box-shadow: 0px 4px 14px 0px #00000047;
  min-height: 60px;
  padding: 0 20px;
}

.header-right {
  button {
    margin-left: 10px;
  }
}

nav {
  @include flex-start;
}

nav a {
  margin: 0 8px;
  text-decoration: none;
}

nav a.router-link-exact-active {
  font-weight: bold;
}
</style>
