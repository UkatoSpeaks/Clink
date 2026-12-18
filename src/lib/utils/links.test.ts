import assert from 'node:assert/strict';
import { buildUpiLink } from './upi.ts';
import { buildWhatsAppLink } from './whatsapp.ts';

assert.equal(
	buildUpiLink('asha@okaxis', 'Asha & Co', 49950, 'Order #12'),
	'upi://pay?pa=asha@okaxis&pn=Asha%20%26%20Co&am=499.50&cu=INR&tn=Order%20%2312'
);
assert.equal(buildUpiLink('asha@okaxis', 'Asha'), 'upi://pay?pa=asha@okaxis&pn=Asha&cu=INR');
assert.throws(() => buildUpiLink('asha@okaxis', 'Asha', 499.5), RangeError);
assert.throws(() => buildUpiLink('asha@okaxis', 'Asha', 0), RangeError);

for (const number of ['9876543210', '+91 98765-43210', '09876543210', '00919876543210']) {
	assert.equal(
		buildWhatsAppLink(number, 'Hi, 2 kg & नमस्ते'),
		'https://wa.me/919876543210?text=Hi%2C%202%20kg%20%26%20%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87'
	);
}
// A 10-digit number that itself starts with 91
assert.equal(buildWhatsAppLink('9198765432', ''), 'https://wa.me/919198765432?text=');
assert.throws(() => buildWhatsAppLink('+1 415 555 0100', 'Hi'), RangeError);
