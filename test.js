const test = require('node:test');
const assert = require('node:assert');
const { voronoi } = require('./');

test('three marks inside a window keep their names', () => {
  const points = { type: 'FeatureCollection', features: [
    { type: 'Feature', properties: { name: 'one' }, geometry: { type: 'Point', coordinates: [1, 1] } },
    { type: 'Feature', properties: { name: 'two' }, geometry: { type: 'Point', coordinates: [3, 1] } },
    { type: 'Feature', properties: { name: 'three' }, geometry: { type: 'Point', coordinates: [2, 3] } },
  ] };
  const cells = voronoi(points, { bbox: [0, 0, 4, 4] });
  assert.equal(cells.features.length, 3);
  assert.deepEqual(cells.features.map((f) => f.properties.name), ['one', 'two', 'three']);
});
