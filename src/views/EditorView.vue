<script setup>
// Dev-only post editor. Talks to the `post-editor` plugin in vite.config.js.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const api = (path, options = {}) =>
  fetch(`/__editor${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  }).then(async (res) => {
    const body = await res.json()
    if (!res.ok) throw new Error(body.error || res.statusText)
    return body
  })

const posts = ref([])
const current = ref(null) // { folder, slug } of the open post, or null for a new one
const slug = ref('')
const content = ref('')
const saved = ref('')
const preview = ref(null)
const status = ref('')

const dirty = computed(() => content.value !== saved.value)
const isNew = computed(() => !current.value)

const today = () => new Date().toISOString().slice(0, 10)
const template = () => `---\ntitle: \ndate: ${today()}\ntags: []\nexcerpt: \n---\n\n`

async function loadList() {
  posts.value = await api('/posts')
}

function confirmDiscard() {
  return !dirty.value || window.confirm('Discard unsaved changes?')
}

async function open(post) {
  if (!confirmDiscard()) return
  const { content: text } = await api(`/post?folder=${post.folder}&slug=${post.slug}`)
  current.value = post
  slug.value = post.slug
  content.value = saved.value = text
  status.value = ''
}

function newPost() {
  if (!confirmDiscard()) return
  current.value = null
  slug.value = ''
  content.value = template()
  saved.value = ''
  status.value = ''
}

async function save() {
  try {
    const folder = current.value?.folder || 'drafts'
    await api('/post', {
      method: 'PUT',
      body: JSON.stringify({ folder, slug: slug.value, content: content.value, create: isNew.value })
    })
    current.value = { folder, slug: slug.value }
    saved.value = content.value
    status.value = `saved ${folder}/${slug.value}.md`
    await loadList()
  } catch (err) {
    status.value = `error: ${err.message}`
  }
}

async function move() {
  if (!current.value || dirty.value) return
  const from = current.value.folder
  const to = from === 'drafts' ? 'published' : 'drafts'
  try {
    await api('/move', { method: 'POST', body: JSON.stringify({ slug: current.value.slug, from, to }) })
    current.value = { folder: to, slug: current.value.slug }
    status.value = `moved to ${to}/`
    await loadList()
  } catch (err) {
    status.value = `error: ${err.message}`
  }
}

let timer
watch(content, (text) => {
  clearTimeout(timer)
  timer = setTimeout(async () => {
    try {
      preview.value = await api('/preview', { method: 'POST', body: JSON.stringify({ content: text }) })
    } catch {
      // keep the last preview
    }
  }, 250)
})

function onKey(event) {
  if ((event.metaKey || event.ctrlKey) && event.key === 's') {
    event.preventDefault()
    save()
  }
}

function onBeforeUnload(event) {
  if (dirty.value) event.preventDefault()
}

onMounted(() => {
  loadList()
  newPost()
  window.addEventListener('keydown', onKey)
  window.addEventListener('beforeunload', onBeforeUnload)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('beforeunload', onBeforeUnload)
})
</script>

<template>
  <section class="editor">
    <aside class="editor-sidebar">
      <button class="editor-button" type="button" @click="newPost">+ new post</button>
      <template v-for="folder in ['drafts', 'published']" :key="folder">
        <h2 class="editor-folder">{{ folder }}</h2>
        <button
          v-for="post in posts.filter((p) => p.folder === folder)"
          :key="post.slug"
          type="button"
          class="editor-item"
          :class="{ active: current?.folder === folder && current?.slug === post.slug }"
          @click="open(post)"
        >
          {{ post.slug }}
        </button>
      </template>
    </aside>

    <div class="editor-main">
      <div class="editor-toolbar">
        <input
          v-model="slug"
          class="editor-slug"
          placeholder="post-slug"
          aria-label="Slug"
          :disabled="!isNew"
        />
        <button class="editor-button" type="button" :disabled="!slug || !dirty" @click="save">
          save{{ dirty ? ' •' : '' }}
        </button>
        <button v-if="current" class="editor-button" type="button" :disabled="dirty" @click="move">
          {{ current.folder === 'drafts' ? 'publish' : 'unpublish' }}
        </button>
        <RouterLink v-if="current && !dirty" class="editor-link" :to="`/blog/${current.slug}`">view</RouterLink>
        <span class="editor-status">{{ status }}</span>
      </div>

      <div class="editor-panes">
        <textarea v-model="content" class="editor-text" spellcheck="true" aria-label="Markdown"></textarea>
        <article class="editor-preview">
          <template v-if="preview">
            <div class="post-meta">
              <time>{{ preview.date }}</time>
              <span>/</span>
              <span>{{ preview.readingMinutes }} min read</span>
              <span v-for="tag in preview.tags" :key="tag">#{{ tag }}</span>
            </div>
            <h1 class="post-title">{{ preview.title }}</h1>
            <div class="post-body" v-html="preview.html"></div>
          </template>
        </article>
      </div>
    </div>
  </section>
</template>
