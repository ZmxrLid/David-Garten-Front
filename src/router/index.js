import Vue from 'vue'
import VueRouter from 'vue-router'
// import HomeView from '../views/HomeView.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/master',
    component: () => import('../views/Master/ManageMaster.vue'),
    redirect: '/master/delete',
    children: [

    ]
  }, {
    path: '/teacher',
    component: () => import('../views/Teacher/ManageTeacher.vue'),
    redirect: '/teacher/delete',
    children: [

    ]
  }
]

const router = new VueRouter({
  mode: 'hash',
  base: process.env.BASE_URL,
  routes
})

export default router
