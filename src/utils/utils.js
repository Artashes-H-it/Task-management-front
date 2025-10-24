
import { ref } from "vue";
import router from "../router/index.js";
export const isAuthenticated = ref(!!localStorage.getItem("token"));
export const userEmail = ref(localStorage.getItem("userEmail") || '');
export function loginUser(token, email) {
    localStorage.setItem("token", token);
    isAuthenticated.value = true;
    userEmail.value = email;
}
export function logoutUser() {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("userEmail");
    userEmail.value = '';
    isAuthenticated.value = false;
    router.push({ name: 'login' })
}