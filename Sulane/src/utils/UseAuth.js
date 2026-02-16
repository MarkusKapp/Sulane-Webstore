import { ref, onMounted } from "vue";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase.js";

// Reactive variables to track the authentication state
const isUserLoggedIn = ref(false);
const userEmail = ref("");

export function useAuth() {
    onMounted(() => {
        // Watch for authentication state changes
        onAuthStateChanged(auth, (user) => {
            if (user) {
                isUserLoggedIn.value = true;
                userEmail.value = user.email;
            } else {
                isUserLoggedIn.value = false;
                userEmail.value = "";
            }
        });
    });

    return {
        isUserLoggedIn,
        userEmail,
    };
}