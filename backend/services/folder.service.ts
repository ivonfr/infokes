import {
  getRootFolders,
  getChildrenFolders,
  getFilesByFolder,
  searchFolders,
  searchFiles
} from '../repositories/folder.repository'

export async function fetchRootFolders() {
  return await getRootFolders()
}

export async function fetchChildrenFolders(id: number) {
  return await getChildrenFolders(id)
}

export async function fetchFolderContent(id: number) {
  const folders = await getChildrenFolders(id)
  const files = await getFilesByFolder(id)

  return { folders, files }
}

export async function searchAll(keyword: string) {
  const q = `%${keyword}%`

  const folders = await searchFolders(q)
  const files = await searchFiles(q)

  return { folders, files }
}