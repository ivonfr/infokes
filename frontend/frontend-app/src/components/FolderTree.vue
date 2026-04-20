<template>
  <div>
    <FolderNode
      v-for="f in folders"
      :key="f.id"
      :folder="f"
      @select="emit('select', $event)"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import FolderNode from './FolderNode.vue'

const folders = ref([])
const emit = defineEmits(['select'])

onMounted(async () => {
  const res = await fetch('http://localhost:3000/api/v1/folders/root')
  folders.value = await res.json()
})
</script>