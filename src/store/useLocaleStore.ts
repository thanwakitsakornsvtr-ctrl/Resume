import { create } from 'zustand'

export type Locale = 'en' | 'th'
import { LOCALE_STORAGE_KEY } from './preferences.ts'
export { LOCALE_STORAGE_KEY } from './preferences.ts'

interface LocaleState {
  locale: Locale
  initialized: boolean
  initialize: () => void
  selectLocale: (locale: Locale) => void
}

export const useLocaleStore = create<LocaleState>((set, get) => ({
  // Keep server output and the first hydration render identical.
  locale: 'en',
  initialized: false,
  initialize: () => {
    if (get().initialized) return
    let saved: string | null = null
    try {
      saved = localStorage.getItem(LOCALE_STORAGE_KEY)
    } catch {
      /* Storage can be unavailable in private/restricted contexts. */
    }
    set({
      locale: saved === 'th' ? 'th' : 'en',
      initialized: true,
    })
  },
  selectLocale: (locale) => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale)
    } catch {
      /* The current visit still works without persistence. */
    }
    set({ locale })
  },
}))
