import assert from 'node:assert/strict';
import { layoutBlocks } from './bio-layout.ts';
import { formatPrice } from './price.ts';

const layouts = (...types: ('product' | 'link')[]) =>
	layoutBlocks(types.map((type) => ({ type }))).map(({ layout }) => layout);

assert.deepEqual(layouts(), []);
assert.deepEqual(layouts('link', 'product', 'product', 'product'), [
	'full',
	'featured',
	'grid',
	'grid'
]);
assert.deepEqual(layouts('product', 'product', 'product', 'product'), [
	'featured',
	'grid',
	'grid',
	'row'
]);
assert.deepEqual(layouts('product', 'product', 'link', 'product'), [
	'featured',
	'row',
	'full',
	'row'
]);

assert.equal(formatPrice(1800, 'USD'), '$18');
assert.equal(formatPrice(1850, 'USD'), '$18.50');
assert.equal(formatPrice(49900, 'INR'), '₹499');
