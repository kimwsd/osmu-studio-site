const test = require('node:test');
const assert = require('node:assert/strict');

const {
  WORK_FILTERS,
  getWorkCategories,
  getPrimaryWorkCategory,
  normalizeWorkCategoryId,
} = require('../work-categories.js');

test('the archived Work filter order and aliases remain consistent', () => {
  const ids = WORK_FILTERS.map(({id}) => id);
  assert.deepEqual(ids, ['all', 'brand-strategy', 'identity-package', 'space-branding', 'campaign-marketing', 'video']);
  for (const [alias, id] of Object.entries({branding:ids[1], 'ci-bi':ids[2], package:ids[2], space:ids[3], marketing:ids[4]})) {
    assert.equal(normalizeWorkCategoryId(alias), id);
  }
});

test('legacy Space + Branding projects remain in both corresponding filters', () => {
  assert.deepEqual(getWorkCategories('Space + Branding'), ['brand-strategy', 'space-branding']);
});

test('legacy project categories resolve to the current shared labels', () => {
  for (const [value, label] of Object.entries({
    'Brand Identity':'Identity & Package', Packaging:'Identity & Package',
    'Space Design':'Space Branding', Marketing:'Campaign & Marketing', Video:'Brand Film',
    Branding:'Brand Strategy', 'Space + Branding':'Brand Strategy'
  })) {
    assert.equal(getPrimaryWorkCategory(value), label, value);
    assert.ok(WORK_FILTERS.some(item => item.label === label));
  }
});
