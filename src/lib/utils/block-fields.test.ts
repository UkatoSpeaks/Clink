import assert from 'node:assert/strict';
import { blockFieldsSchema } from './block-fields.ts';

const parse = (fields: Partial<Record<string, string>>) =>
	blockFieldsSchema.safeParse({
		title: 'Tote',
		description: '',
		url: '',
		imageUrl: '',
		price: '',
		...fields
	});

assert.deepEqual(parse({ price: ' 499.50 ' }).data, {
	title: 'Tote',
	description: null,
	url: null,
	imageUrl: null,
	price: 49950
});
assert.equal(parse({ price: '1,299' }).data?.price, 129900);
assert.equal(parse({ price: '0.29' }).data?.price, 29);
assert.equal(parse({ url: 'https://shop.example/tote' }).data?.url, 'https://shop.example/tote');

for (const bad of [
	{ title: '  ' },
	{ price: '-5' },
	{ price: '0' },
	{ price: '4.999' },
	{ price: 'abc' },
	{ url: 'javascript:alert(1)' },
	{ imageUrl: 'shop.example/tote.jpg' }
]) {
	assert.equal(parse(bad).success, false, JSON.stringify(bad));
}
