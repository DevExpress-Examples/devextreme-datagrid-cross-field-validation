import { describe, it, expect } from 'vitest';

import { mount } from '@vue/test-utils';
import DataGridValidation from '../DataGridValidation.vue';

describe('DataGridValidation', () => {
  it('renders the DevExtreme widget', () => {
    const wrapper = mount(DataGridValidation);
    expect(wrapper.find('.dx-datagrid').exists()).toBe(true);
  });
});
