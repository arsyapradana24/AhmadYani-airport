import test from 'node:test';
import assert from 'node:assert/strict';
import { GUIDE_TOPICS } from '../data/guide';
import { filterGuideTopics } from './guideSearch';

test('filterGuideTopics returns all topics per category when query is empty', () => {
  const domestik = filterGuideTopics(GUIDE_TOPICS, 'domestik', '');
  const internasional = filterGuideTopics(GUIDE_TOPICS, 'internasional', '');

  assert.equal(domestik.length, 4);
  assert.equal(internasional.length, 6);
});

test('filterGuideTopics searches across steps, titles, and notes', () => {
  const voa = filterGuideTopics(GUIDE_TOPICS, 'internasional', 'Visa On Arrival');
  assert.equal(voa.length, 1);
  assert.equal(voa[0].id, 'int-kedatangan');

  const bagasi = filterGuideTopics(GUIDE_TOPICS, 'domestik', '7 Kg');
  assert.equal(bagasi.length, 1);
  assert.equal(bagasi[0].id, 'dom-keberangkatan');
});
