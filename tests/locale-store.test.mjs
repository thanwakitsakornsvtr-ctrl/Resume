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
    dialogOpen: false,
  })
})
after(() => {
  if (originalStorage)
    Object.defineProperty(globalThis, 'localStorage', originalStorage)
  else delete globalThis.localStorage
})

test('a new visitor enters directly in English without a blocking language modal', () => {
  assert.equal(useLocaleStore.getState().locale, 'en')
  assert.equal(useLocaleStore.getState().dialogOpen, false)
  useLocaleStore.getState().initialize()
  assert.equal(useLocaleStore.getState().locale, 'en')
  assert.equal(useLocaleStore.getState().initialized, true)
  assert.equal(useLocaleStore.getState().dialogOpen, false)
})

test('a returning visitor keeps Thai without opening a dialog', () => {
  memory.set(LOCALE_STORAGE_KEY, 'th')
  useLocaleStore.getState().initialize()
  assert.equal(useLocaleStore.getState().locale, 'th')
  assert.equal(useLocaleStore.getState().dialogOpen, false)
})

test('an unsupported stored value falls back safely to English', () => {
  memory.set(LOCALE_STORAGE_KEY, 'invalid')
  useLocaleStore.getState().initialize()
  assert.equal(useLocaleStore.getState().locale, 'en')
  assert.equal(useLocaleStore.getState().dialogOpen, false)
})

test('explicitly opening the chooser and selecting a language persists and closes it', () => {
  useLocaleStore.getState().initialize()
  useLocaleStore.getState().openDialog()
  assert.equal(useLocaleStore.getState().dialogOpen, true)
  useLocaleStore.getState().selectLocale('th')
  assert.equal(useLocaleStore.getState().dialogOpen, false)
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
  assert.equal(useLocaleStore.getState().dialogOpen, false)
  assert.doesNotThrow(() => useLocaleStore.getState().selectLocale('th'))
  assert.equal(useLocaleStore.getState().locale, 'th')
  assert.equal(useLocaleStore.getState().dialogOpen, false)
})
