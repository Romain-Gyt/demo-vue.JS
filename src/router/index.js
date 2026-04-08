import { createRouter, createWebHistory} from "vue-router";
import EquipmentView from '@/views/EquipmentView.vue';
import AdminView from '@/views/AdminView.vue';

 export const routes = [
    {
        path: '/',
        name:'home',
        component: EquipmentView,
        meta: { title: 'Liste du matériel' }
    },
    {
        path: '/admin/:id?',
        name:'admin',
        component: AdminView,
        meta: { title: 'Gestion Stock' }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

router.beforeEach((to, from, next) => {
    if (to.name === 'admin') {
        // Since we are checking user store, we need to import it
        // However, pinia needs to be initialized first
        // In a real app we might need to handle this differently
        // but for now let's just allow it or simulate it
        // The proper way in Vue Router 4 with Pinia:
        import('@/store/user.js').then(({ useUserStore }) => {
            const userStore = useUserStore();
            if (userStore.isAdmin) {
                next();
            } else {
                next({ name: 'home' });
            }
        });
    } else {
        next();
    }
});

export default router;