<template>
  <div>
    <h3 v-if="search">Search Result</h3>

    <h3 v-else-if="selectedFolder">
      {{ selectedFolder.name }}
    </h3>
    <div style="margin-left: 10px;">
    <!-- SUBFOLDER -->
      <div v-for="folder in folders" :key="folder.id">
        📁 <span style="color: blue">{{ folder.name }}</span>
      </div>

      <!-- FILE -->
      <div v-for="file in files" :key="file.id">
        📄 <span style="color: green">{{ file.name }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

type Folder = {
  id: number
  name: string
}

type File = {
  id: number
  name: string
}

const props = defineProps(['selectedFolder', 'search'])

const folders = ref<Folder[]>([])
const files = ref<File[]>([])


let timeout: ReturnType<typeof setTimeout>

watch(() => props.search, (newSearch) => {
  clearTimeout(timeout)

  timeout = setTimeout(async () => {

    /* 🔥 KALAU SEARCH KOSONG */
    if (!newSearch) {
      if (!props.selectedFolder) {
        folders.value = []
        files.value = []
        return
      }

      const res = await fetch(
        `http://localhost:3000/api/v1/folders/${props.selectedFolder.id}/content`
      )

      const data = await res.json()

      folders.value = data.folders
      files.value = data.files
      return
    }

    /* 🔍 KALAU ADA SEARCH */
    const res = await fetch(
      `http://localhost:3000/api/v1/search?q=${newSearch}`
    )

    const data = await res.json()

    folders.value = data.folders
    files.value = data.files

  }, 500)
})

watch(
  () => props.selectedFolder,
  async (newFolder) => {
    if (!newFolder || props.search) return

    const res = await fetch(
      `http://localhost:3000/api/v1/folders/${newFolder.id}/content`
    )

    const data = await res.json()

    folders.value = data.folders
    files.value = data.files
  }
)
</script>