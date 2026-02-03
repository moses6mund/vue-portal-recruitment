import { createRouter, createWebHistory } from 'vue-router'

const getUserRole = () => {
  const user = JSON.parse(localStorage.getItem('user'))
  return user?.roles || ''
}

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'login',
            component: () => import('../views/auth/Login.vue')
        },
        {
            path: '/dashboard',
            name: 'DashboardView',
            component: () => import('../views/DashboardView.vue'),
            props: () => ({ roles: getUserRole() })
        },
        {
            path: '/register',
            name: 'Register',
            component: () => import('../views/auth/Register.vue')
        },
        {
            path: '/posts',
            name: 'PostIndex',
            component: () => import('../views/posts/PostIndex.vue'),
            props: () => ({roles: getUserRole()})
        },
        {
            path: '/posts/create',
            name: 'PostCreate',
            component: () => import('../views/posts/PostCreate.vue')
        },
        {
            path: '/posts/:id/edit',
            name: 'PostEdit',
            component: () => import('../views/posts/PostEdit.vue'),
            props:true
        },
        {
            path: '/posts/:id/show',
            name: 'PostShow',
            component: () => import('../views/posts/PostShow.vue')
        },
        {
            path: '/users',
            name: 'UserIndex',
            component: () => import('../views/users/UserIndex.vue')
        },
        {
             path: '/users/create',
            name: 'UserCreate',
            component: () => import('../views/users/UserCreate.vue')
        },
        {
             path: '/users/:id/edit',
            name: 'UserEdit',
            component: () => import('../views/users/UserEdit.vue'),
            props: () => ({roles: getUserRole()})
        },
        {
            path: '/applications',
            name: 'ApplicationIndex',
            component: () => import('../views/applications/ApplicationIndex.vue') 
        },
        {
            path: '/posts/:id/apply',
            name: 'ApplicationCreate',
            component: () => import('../views/applications/ApplicationCreate.vue')
        },
        {
            path: '/applications/:id/panelists',
            name: 'Assign',
            component: () => import('../views/assigns/Assign.vue')
        },
        {
            path: '/forgot/password',
            name: 'ForgotPassword',
            component: () => import('../views/auth/ForgotPassword.vue')
        },
        {
            path: '/reset/password',
            name: 'ResetPassword',
            component: () => import('../views/auth/ResetPassword.vue')
        }
        
    ]
})

export default router