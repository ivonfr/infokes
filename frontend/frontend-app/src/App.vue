<template>
  <div>
    <input
      v-model="search"
      placeholder="Search..."
      style="width: 100%; padding: 8px;"
    />

    <div style="display: flex; height: 90vh">
      <div style="width: 30%">
        <FolderTree @select="setSelected" />
      </div>

      <div style="width: 70%">
        <FolderList
          :selectedFolder="selectedFolder"
          :search="search"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FolderTree from './components/FolderTree.vue'
import FolderList from './components/FolderList.vue'

const selectedFolder = ref(null)
const search = ref('')

function setSelected(folder) {
  selectedFolder.value = folder
}
</script>