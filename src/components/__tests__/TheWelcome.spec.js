import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TheWelcome from '../TheWelcome.vue'

describe('TheWelcome', () => {
  it('it displays the welcome message', () => {
    const component = mount(TheWelcome)
    expect(component.text()).toContain('Vite')
  })
})
