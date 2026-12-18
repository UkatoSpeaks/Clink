import assert from 'node:assert/strict';
import { profileFieldsSchema } from './profile-fields.ts';

const parse = (fields: Record<string, unknown>) =>
	profileFieldsSchema.safeParse({
		displayName: '',
		bio: '',
		whatsappNumber: '',
		upiId: '',
		socials: { instagram: '', tiktok: '', youtube: '' },
		...fields
	});

assert.deepEqual(parse({}).data, {
	displayName: null,
	bio: null,
	whatsappNumber: null,
	upiId: null,
	socials: []
});
assert.equal(parse({ whatsappNumber: '098765 43210' }).data?.whatsappNumber, '+919876543210');
assert.equal(parse({ upiId: ' Asha.K@OKAXIS ' }).data?.upiId, 'asha.k@okaxis');
assert.deepEqual(
	parse({ socials: { instagram: '', tiktok: '', youtube: 'https://youtube.com/@asha' } }).data
		?.socials,
	[{ platform: 'youtube', url: 'https://youtube.com/@asha' }]
);

for (const bad of [
	{ whatsappNumber: '12345' },
	{ whatsappNumber: '+1 415 555 0100' },
	{ upiId: 'asha' },
	{ upiId: 'asha@ok axis' },
	{ bio: 'a'.repeat(161) },
	{ socials: { instagram: 'instagram.com/asha', tiktok: '', youtube: '' } }
]) {
	assert.equal(parse(bad).success, false, JSON.stringify(bad));
}
