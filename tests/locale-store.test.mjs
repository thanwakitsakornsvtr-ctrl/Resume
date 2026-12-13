import assert from 'node:assert/strict'
import { after, beforeEach, test } from 'node:test'
import {
  LOCALE_STORAGE_KEY,
  useLocaleStore,
} from '../src/store/useLocaleStore.ts'

const originalStorage = Object.getOwnPropertyDescriptor(
  globalThis,
  'localStorage',
)
let memory
beforeEach(() => {
  memory = new Map()
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key) => memory.get(key) ?? null,
      setItem: (key, value) => memory.set(key, value),
    },
  })
  useLocaleStore.setState({
    locale: 'en',
    initialized: false,
  })
})
after(() => {
  if (originalStorage)
    Object.defineProperty(globalThis, 'localStorage', originalStorage)
  else delete globalThis.localStorage
})

test('a new visitor enters directly in English', () => {
  assert.equal(useLocaleStore.getState().locale, 'en')
  useLocaleStore.getState().initialize()
  assert.equal(useLocaleStore.getState().locale, 'en')
  assert.equal(useLocaleStore.getState().initialized, true)
})

test('a returning visitor keeps Thai from storage', () => {
  memory.set(LOCALE_STORAGE_KEY, 'th')
  useLocaleStore.getState().initialize()
  assert.equal(useLocaleStore.getState().locale, 'th')
})

test('an unsupported stored value falls back safely to English', () => {
  memory.set(LOCALE_STORAGE_KEY, 'invalid')
  useLocaleStore.getState().initialize()
  assert.equal(useLocaleStore.getState().locale, 'en')
})

test('selecting a language persists it to storage', () => {
  useLocaleStore.getState().initialize()
  useLocaleStore.getState().selectLocale('th')
  assert.equal(useLocaleStore.getState().locale, 'th')
  assert.equal(memory.get(LOCALE_STORAGE_KEY), 'th')
  useLocaleStore.getState().selectLocale('en')
  assert.equal(useLocaleStore.getState().locale, 'en')
  assert.equal(memory.get(LOCALE_STORAGE_KEY), 'en')
  useLocaleStore.getState().initialize()
  assert.equal(useLocaleStore.getState().locale, 'en')
})

test('blocked browser storage does not prevent initializing or switching languages', () => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get() {
      throw new Error('Storage blocked')
    },
  })
  assert.doesNotThrow(() => useLocaleStore.getState().initialize())
  assert.doesNotThrow(() => useLocaleStore.getState().selectLocale('th'))
  assert.equal(useLocaleStore.getState().locale, 'th')
})
