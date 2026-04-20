<template>
  <div style="margin-left: 10px">
    
    <div @click="selectFolder">
      📁 {{ folder.name }}
      <button @click.stop="toggle">
        {{ open ? '-' : '+' }}
      </button>
    </div>

    <div v-if="open">
      <FolderNode
        v-for="child in children"
        :key="child.id"
        :folder="child"
        @select="$emit('select', $event)"
      />
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps(['folder'])
const emit = defineEmits(['select'])

const open = ref(false)
const children = ref([])

async function toggle() {
  open.value = !open.value

  if (open.value && children.value.length === 0) {
    const res = await fetch(
      `http://localhost:3000/api/v1/folders/${props.folder.id}/children`
    )
    children.value = await res.json()
  }
}

function selectFolder() {
  emit('select', props.folder)
}
</script>