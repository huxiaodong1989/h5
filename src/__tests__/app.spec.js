import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StatCard from '../components/StatCard.vue'

describe('StatCard', () => {
  it('renders props.label and props.value when passed', () => {
    const label = 'Total Users'
    const value = 1000
    const wrapper = mount(StatCard, {
      props: { label, value }
    })
    expect(wrapper.text()).toContain(label)
    expect(wrapper.text()).toContain(value.toString())
  })

  it('renders props.unit when passed', () => {
    const unit = 'persons'
    const wrapper = mount(StatCard, {
      props: { label: 'Test', value: 10, unit }
    })
    expect(wrapper.text()).toContain(unit)
  })
})
