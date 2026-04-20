import { describe, it, expect, vi } from 'vitest'
import { fetchFolderContent, searchAll } from './folder.service'
import * as repo from '../repositories/folder.repository'

describe('Folder Service', () => {

  describe('fetchFolderContent', () => {
    it('should return folders and files', async () => {

      // Mock repository
      vi.spyOn(repo, 'getChildrenFolders').mockResolvedValue([
        { id: 1, name: 'API', parentId: null }
      ])

      vi.spyOn(repo, 'getFilesByFolder').mockResolvedValue([
        { id: 1, name: 'index.ts', folderId: 1 }
      ])

      // Call function
      const result = await fetchFolderContent(1)

      // Assertion 
      expect(result).toEqual({
        folders: [
          { id: 1, name: 'API', parentId: null }
        ],
        files: [
          { id: 1, name: 'index.ts', folderId: 1 }
        ]
      })

      expect(repo.getChildrenFolders).toHaveBeenCalledWith(1)
      expect(repo.getFilesByFolder).toHaveBeenCalledWith(1)
    })
  })

  describe('searchAll', () => {
    it('should return search result', async () => {

      // Mock repository
      vi.spyOn(repo, 'searchFolders').mockResolvedValue([
        { id: 1, name: 'API', parentId: null }
      ])

      vi.spyOn(repo, 'searchFiles').mockResolvedValue([
        { id: 2, name: 'api.ts', folderId: 1 }
      ])

      // Call function
      const result = await searchAll('api')

      // Assertion
      expect(result).toEqual({
        folders: [
          { id: 1, name: 'API', parentId: null }
        ],
        files: [
          { id: 2, name: 'api.ts', folderId: 1 }
        ]
      })

      
      expect(repo.searchFolders).toHaveBeenCalled()
      expect(repo.searchFiles).toHaveBeenCalled()
    })
  })

})