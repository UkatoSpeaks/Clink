import assert from 'node:assert/strict';
import { usernameSchema } from './username.ts';

assert.equal(usernameSchema.parse('  Maya_Kerr '), 'maya_kerr');
assert.equal(usernameSchema.parse('m42'), 'm42');
for (const bad of ['ab', 'maya kerr', 'maya.kerr', 'a'.repeat(31), 'Dashboard', 'login', '']) {
	assert.equal(usernameSchema.safeParse(bad).success, false, bad);
}
