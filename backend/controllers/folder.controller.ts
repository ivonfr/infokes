import {
  fetchRootFolders,
  fetchChildrenFolders,
  fetchFolderContent,
  searchAll
} from '../services/folder.service'

export const folderController = {
  getRoot: async () => {
    return await fetchRootFolders()
  },

  getChildren: async ({ params }: any) => {
    return await fetchChildrenFolders(Number(params.id))
  },

  getContent: async ({ params }: any) => {
    return await fetchFolderContent(Number(params.id))
  },

  search: async ({ query }: any) => {
    return await searchAll(query.q)
  }
}