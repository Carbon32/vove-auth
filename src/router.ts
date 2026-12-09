import { createWebHistory, createRouter } from "vue-router"
import About from "./pages/About.vue"
import Home from "./pages/Home.vue"
import NotFound from "./pages/NotFound.vue"
import Auth from "./pages/Auth.vue"
import Terms from "./pages/Terms.vue"
import Privacy from "./pages/Privacy.vue"
import Profile from "./pages/Profile.vue"
import Actions from "./pages/Actions.vue"
import PasswordRecovery from "./pages/PasswordRecovery.vue"
import Contact from "./pages/Contact.vue"
import { useAuthStore } from "./stores/auth"

const routes = [
    { path: "/", component: Home },
    { path: "/auth", component: Auth },
    { path: "/about", component: About },
    { path: "/contact", component: Contact },
    { path: "/:pathMatch(.*)*", component: NotFound },

    { path: "/profile", component: Profile },
    { path: "/confirm", component: Actions },
    { path: "/verify_email", component: Actions },
    { path: "/confirm_email", component: Actions },
    { path: "/forgot_password", component: PasswordRecovery },
    { path: "/reset_password", component: PasswordRecovery },

    { path: "/terms", component: Terms },
    { path: "/privacy", component: Privacy },
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior() {
        return { top: 0 }
    }
})

router.beforeEach((to) => {
    const auth = useAuthStore()
    if (to.path === "/auth" && auth.is_authenticated) {
        return { path: "/profile", replace: true }
    }
})
