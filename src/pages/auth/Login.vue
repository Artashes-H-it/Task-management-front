
<script setup>
import { ref, reactive } from 'vue';
import InputField from "../../components/ui/InputField.vue";
import BaseButton from "../../components/ui/BaseButton.vue";
import api from "../../api/axios.js";
import router from "../../router/index.js";
import { loginUser  } from "../../utils/utils.js";


const email = ref('');
const password = ref('');
const loading = ref(false);
const loginError = ref('');
const errors = reactive({email: '', password: ''});

const validateForm = () => {
  errors.email = '';
  errors.password = '';

  let valid = true;

  if (!email.value) {
    errors.email = 'Email is required';
    valid = false;
  } else if (!/\S+@\S+\.\S+/.test(email.value)) {
    errors.email = 'Email is invalid';
    valid = false;
  }

  if (!password.value) {
    errors.password = 'Password is required';
    valid = false;
  } else if (password.value.length < 6) {
    errors.password = 'Password must be at least 6 characters';
    valid = false;
  }

  return valid;
};

const validateEmail = (value) => {
  return /\S+@\S+\.\S+/.test(value) ? '' : 'Email is invalid';
};

const handleLogin = async (e) => {
  e.preventDefault();

  loginError.value = '';
  if (!validateForm()) return;
  loading.value = true;

  const formData = new FormData();
  formData.append("email", email.value);
  formData.append("password", password.value);

  try {
    const response = await api.post("/login", formData);
    const { user, token } = response.data;
    localStorage.setItem("token", token);
    localStorage.setItem("userId", user.id);
    localStorage.setItem("userEmail", user.email);
    router.push({ name: 'home' })

    loginUser(token, user.email);

  }catch(error) {
    alert("Error submitting form", error);
  }

};
</script>

<template>
  <div class="login-container">
    <h2>Login</h2>
    <form @submit.prevent="handleLogin">
      <div class="form-group">
        <InputField
            v-model="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
            :required="true"
            :validator="validateEmail"
        />
        <span v-if="errors.email" class="error">{{ errors.email }}</span>
      </div>

      <div class="form-group">
        <InputField
            v-model="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            :required="true"
        />
        <span v-if="errors.password" class="error">{{ errors.password }}</span>
      </div>

      <BaseButton type="submit" :disabled="loading">{{ loading ? 'Logging in...' : 'Login' }}</BaseButton>
    </form>

    <div v-if="loginError" class="error">{{ loginError }}</div>
  </div>
</template>

<style  lang="scss" scoped>

@import '../../assets/styles/main.scss';

.login-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid $light-gray-clolor;
  border-radius: 8px;
}

.form-group {
  margin-bottom: 15px;
}

input {
  width: 100%;
  padding: 8px;
  margin-top: 5px;
  box-sizing: border-box;
}

button {
  width: 100%;
  padding: 10px;
  background-color: $primary-color;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:disabled {
  background-color: $light-gray-clolor;
  cursor: not-allowed;
}

.error {
  color: red;
  font-size: $font-size-16;
}
</style>
