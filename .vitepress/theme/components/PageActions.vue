<script setup lang="ts">
import { useData } from 'vitepress'
import { onBeforeUnmount, ref } from 'vue'

const { frontmatter, theme } = useData()
const dialog = ref<HTMLDialogElement>()
const status = ref<'copy' | 'copied' | 'failed'>('copy')
let reset: ReturnType<typeof setTimeout> | undefined

async function copyMarkdown(): Promise<void> {
  clearTimeout(reset)
  try {
    await navigator.clipboard.writeText(frontmatter.value.articleMarkdown)
    status.value = 'copied'
  } catch {
    status.value = 'failed'
    dialog.value?.showModal()
  }
  reset = setTimeout(() => { status.value = 'copy' }, 3000)
}

function printPage(): void {
  window.print()
}

onBeforeUnmount(() => clearTimeout(reset))
</script>

<template>
  <div class="page-actions" data-pagefind-ignore>
    <button type="button" aria-live="polite" @click="copyMarkdown">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"/>
        <path d="M15 5V3H3v12h2"/>
      </svg>
      {{ theme.pageActions[status] }}
    </button>
    <button type="button" aria-haspopup="dialog" @click="dialog?.showModal()">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/></svg>
      {{ theme.pageActions.view }}
    </button>
    <button type="button" @click="printPage">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 13h12v8H6z"/>
      </svg>
      {{ theme.pageActions.print }}
    </button>
    <dialog ref="dialog" :aria-label="theme.pageActions.view">
      <button type="button" autofocus @click="dialog?.close()">{{ theme.pageActions.close }}</button>
      <pre tabindex="0">{{ frontmatter.articleMarkdown }}</pre>
    </dialog>
  </div>
</template>

<style scoped>
.page-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0 1.25rem;
  border-bottom: 1px solid var(--vp-c-divider);
  padding-bottom: .75rem;
}
button {
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  min-height: 44px;
  color: var(--vp-c-text-2);
  font-size: .85rem;
  font-weight: 600;
}
button:hover, button:focus-visible { color: var(--vp-c-brand-1); }
svg { width: 1rem; fill: none; stroke: currentColor; stroke-width: 1.7; }
dialog {
  margin: auto;
  width: min(90vw, 48rem);
  padding: 0 1.5rem 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: .75rem;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
dialog::backdrop { background: var(--vp-backdrop-bg-color); }
dialog pre { max-height: 65vh; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere; }
</style>
