export interface DevServerUrl {
  url: string
  type?: string
}

// `tunnel` is opt-in, `network` is reachable from a device, `local` only from this machine (and iOS simulators).
const preferredTypes = ['tunnel', 'network', 'local']

/** Picks the dev server URL a native app is most likely to reach, without a trailing slash. */
export const pickDevServerUrl = (urls: DevServerUrl[]): string | undefined => {
  for (const type of preferredTypes) {
    const match = urls.find(entry => entry.type === type)
    if (match) return match.url.replace(/\/+$/, '')
  }
}

/** The `listen` hook's second argument is untyped in Nuxt, `getURLs` is async in older CLI versions. */
export const getListenerUrls = async (listener: unknown): Promise<DevServerUrl[]> => {
  const getURLs = (listener as { getURLs?: () => DevServerUrl[] | Promise<DevServerUrl[]> } | undefined)?.getURLs
  return typeof getURLs === 'function' ? await getURLs.call(listener) : []
}
