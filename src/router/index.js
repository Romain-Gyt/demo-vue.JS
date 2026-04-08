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

export default router;