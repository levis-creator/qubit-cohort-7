import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TopBar from '../TopBar.vue'

describe('TopBar', () => {
  it('it renders on the page', () => {
    const component = mount(TopBar)
    expect(component.text()).toContain('logo')
  })
})
