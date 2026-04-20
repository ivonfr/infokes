import { describe, it, expect } from 'vitest'
import { app } from '../app'

describe('Folder API Integration Test', () => {

  it('should return folder content', async () => {
    const res = await app.handle(
      new Request('http://localhost/api/v1/folders/1/content')
    )

    const data = await res.json()

    expect(res.status).toBe(200)
    expect(data).toHaveProperty('folders')
    expect(data).toHaveProperty('files')
  })

})