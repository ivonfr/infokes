import { prisma } from '../prisma'

export async function getRootFolders() {
  return prisma.folder.findMany({
    where: { parentId: null }
  })
}

export async function getChildrenFolders(parentId: number) {
  return prisma.folder.findMany({
    where: { parentId }
  })
}

export async function getFilesByFolder(folderId: number) {
  return prisma.file.findMany({
    where: { folderId }
  })
}

export async function searchFolders(q: string) {
  return prisma.folder.findMany({
    where: {
      name: {
        contains: q.replace(/%/g, '')
      }
    }
  })
}

export async function searchFiles(q: string) {
  return prisma.file.findMany({
    where: {
      name: {
        contains: q.replace(/%/g, '')
      }
    }
  })
}