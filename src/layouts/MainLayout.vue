<template>
    <Header />
    <main class="main">
      <router-view />
    </main>
    <Footer />
</template>

<script>
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'

export default {
  name: 'MainLayout',
  components: {
    Header,
    Footer
  }
}
</script>

<style scoped>
.main {
  height: 70vh;
  padding: 20px;
  box-sizing: border-box;
}

</style>
