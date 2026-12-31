import IndexView from '@/views/index/Index.vue'
import { createRouter, createWebHistory } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    description?: string
  }
}

// Default title and description.
// Set `meta.title` and `meta.description` in the router configuration to customize each page.
// When changing the title or description, also update the <title> and <meta name="description"> in index.html.
const SITE_TITLE = 'Viteup'
const SITE_DESCRIPTION = 'Welcome to Viteup'

// Template for route-specific titles. ':title' is replaced with the value of `meta.title`.
// Example: ':title | Viteup' becomes 'About | Viteup' when `meta.title` is 'About'.
const SITE_TITLE_TEMPLATE = ':title | Viteup'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'index',
      component: IndexView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/about/Index.vue'),
      meta: {
        title: 'About',
        description: 'Learn more about Viteup',
      },
    },
  ],
})

router.beforeEach((to) => {
  document.title = to.meta.title ? SITE_TITLE_TEMPLATE.replace(':title', to.meta.title) : SITE_TITLE
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', to.meta.description || SITE_DESCRIPTION)
})

export default router
