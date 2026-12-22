import { describe, expect, it } from 'vitest'
import { getListenerUrls, pickDevServerUrl } from '../layer/utils/devServer'

const local = { url: 'http://localhost:3457/', type: 'local' }
const network = { url: 'http://192.168.1.10:3457/', type: 'network' }
const tunnel = { url: 'https://example.trycloudflare.com/', type: 'tunnel' }

describe('pickDevServerUrl', () => {
  it('prefers a network address over localhost', () => {
    expect(pickDevServerUrl([local, network])).toBe('http://192.168.1.10:3457')
  })

  it('prefers a tunnel when there is one', () => {
    expect(pickDevServerUrl([local, network, tunnel])).toBe('https://example.trycloudflare.com')
  })

  it('falls back to the local URL and keeps a base path', () => {
    expect(pickDevServerUrl([{ url: 'http://localhost:3457/app/', type: 'local' }])).toBe('http://localhost:3457/app')
  })

  it('returns undefined without a usable URL', () => {
    expect(pickDevServerUrl([])).toBeUndefined()
  })
})

describe('getListenerUrls', () => {
  it('supports sync and async listeners', async () => {
    expect(await getListenerUrls({ getURLs: () => [local] })).toEqual([local])
    expect(await getListenerUrls({ getURLs: async () => [local] })).toEqual([local])
  })

  it('returns nothing for an unknown listener', async () => {
    expect(await getListenerUrls(undefined)).toEqual([])
    expect(await getListenerUrls({})).toEqual([])
  })
})
