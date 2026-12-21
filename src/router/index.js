import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import BlogView from '@/views/BlogView.vue'
import PostView from '@/views/PostView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/blog',
      name: 'blog',
      component: BlogView
    },
    {
      path: '/blog/:slug',
      name: 'post',
      component: PostView,
      props: (route) => ({ slug: route.params.slug, type: 'post' })
    },
    {
      path: '/til/:slug',
      name: 'til',
      component: PostView,
      props: (route) => ({ slug: route.params.slug, type: 'til' })
    },
    // Post editor (/blog/editor): only in `npm run dev`; the build drops this route and its view.
    ...(import.meta.env.DEV
      ? [{ path: '/blog/editor', name: 'editor', component: () => import('@/views/EditorView.vue') }]
      : [])
  ],
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, top: 72 }
    }
    return { top: 0 }
  }
})

export default router
