import { Elysia } from 'elysia'
import { cors } from '@elysiajs/cors'
import { folderController } from './controllers/folder.controller'

export const app = new Elysia().use(cors())

app.get('/api/v1/folders/root', folderController.getRoot)
app.get('/api/v1/folders/:id/children', folderController.getChildren)
app.get('/api/v1/folders/:id/content', folderController.getContent)
app.get('/api/v1/search', folderController.search)

if (process.env.NODE_ENV !== 'test') {
  app.listen(3000)
  console.log('Backend running at http://localhost:3000')
}else{
    console.log('Backend running test at http://localhost:3000') 
}