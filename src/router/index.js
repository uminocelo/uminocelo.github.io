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
      props: true
    },
    { path: '/sobre', component: () => import('@/views/AboutView.vue') },
    { path: '/projetos', component: () => import('@/views/ProjectsView.vue') },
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

router.afterEach(({ path }) => {
  const titles = { '/sobre': 'Quem é o Celo?', '/projetos': 'Projetos', '/blog': 'Blog', '/': 'Início' }
  if (titles[path]) document.title = titles[path] + ' — Celo'
})

export default router
