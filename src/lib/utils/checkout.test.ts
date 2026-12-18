import assert from 'node:assert/strict';
import { canCheckout, orderCode, orderFieldsSchema } from './checkout.ts';

const shop = { upiId: 'asha@okaxis', currency: 'INR' };
const tote = { type: 'product' as const, price: 49900 };

assert.equal(canCheckout(shop, tote), true);
assert.equal(canCheckout({ ...shop, upiId: null }, tote), false);
assert.equal(canCheckout({ ...shop, currency: 'USD' }, tote), false);
assert.equal(canCheckout(shop, { ...tote, price: null }), false);
assert.equal(canCheckout(shop, { type: 'link', price: 49900 }), false);

assert.equal(orderCode('7d0f6f0e-3c52-4b8e-9a51-0d7a3a5c1e01'), '7D0F6F0E');

assert.deepEqual(
	orderFieldsSchema.parse({ buyerName: ' Ravi ', buyerPhone: '98765 43210', note: '' }),
	{ buyerName: 'Ravi', buyerPhone: '+919876543210', note: null }
);
for (const bad of [
	{ buyerName: '', buyerPhone: '9876543210', note: '' },
	{ buyerName: 'Ravi', buyerPhone: '12345', note: '' },
	{ buyerName: 'Ravi', buyerPhone: '9876543210', note: 'a'.repeat(201) }
]) {
	assert.equal(orderFieldsSchema.safeParse(bad).success, false, JSON.stringify(bad));
}
