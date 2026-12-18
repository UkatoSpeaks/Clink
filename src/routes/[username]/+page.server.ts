import { mayaBlocks, mayaProfile } from '#lib/mock/maya.ts';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// Visitors are often on cheap phones: the page is plain HTML and CSS and ships no JavaScript.
export const csr = false;

// Placeholder: load the profile and its active blocks from the database here.
export const load: PageServerLoad = ({ params }) => {
	if (params.username !== mayaProfile.username) error(404, 'This page does not exist');

	return {
		profile: mayaProfile,
		blocks: mayaBlocks.filter((block) => block.isActive)
	};
};
