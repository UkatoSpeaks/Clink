import type { Block, Profile } from '#lib/types/index.ts';

// Static stand-in for the database. Delete this file once the pages load real profiles.

const createdAt = new Date('2026-11-02T09:00:00Z');

export const mayaProfile: Profile = {
	id: '7d0f6f0e-3c52-4b8e-9a51-0d7a3a5c1e01',
	userId: '7d0f6f0e-3c52-4b8e-9a51-0d7a3a5c1e02',
	username: 'maya',
	displayName: 'Maya Kerr',
	bio: 'Film photographer · Lisbon',
	avatarUrl: null,
	theme: 'default',
	upiId: null,
	// Placeholder: buildWhatsAppLink only accepts Indian numbers for now.
	whatsappNumber: '+91 98765 43210',
	currency: 'USD',
	socials: [
		{ platform: 'instagram', url: 'https://www.instagram.com/' },
		{ platform: 'tiktok', url: 'https://www.tiktok.com/' },
		{ platform: 'youtube', url: 'https://www.youtube.com/' }
	],
	createdAt,
	updatedAt: createdAt
};

/** Fills in the columns a block doesn't set. */
export function mockBlock(
	block: Pick<Block, 'id' | 'type' | 'title' | 'position'> & Partial<Block>
): Block {
	return {
		profileId: mayaProfile.id,
		url: null,
		description: null,
		price: null,
		imageUrl: null,
		isActive: true,
		isBestseller: false,
		createdAt,
		...block
	};
}

export const mayaBlocks: Block[] = [
	mockBlock({
		id: 'b1',
		type: 'product',
		title: 'Lightroom preset pack',
		description: '12 presets, instant download',
		price: 1800,
		url: 'https://example.com/presets',
		imageUrl: '/mock/presets.svg',
		isBestseller: true,
		position: 0
	}),
	mockBlock({
		id: 'b2',
		type: 'product',
		title: 'Photo critique call',
		description: '30 min on video',
		price: 4000,
		url: 'https://example.com/critique',
		imageUrl: '/mock/critique.svg',
		position: 1
	}),
	mockBlock({
		id: 'b3',
		type: 'product',
		title: 'Alfama print',
		description: 'A3, signed',
		price: 6500,
		url: 'https://example.com/print',
		imageUrl: '/mock/print.svg',
		position: 2
	}),
	mockBlock({
		id: 'b4',
		type: 'whatsapp',
		title: 'Ask on WhatsApp',
		description: 'Hi Maya, I found you on Clink and have a question.',
		position: 3
	}),
	mockBlock({
		id: 'b5',
		type: 'link',
		title: 'How I scan film at home',
		url: 'https://example.com/scanning',
		position: 4
	}),
	mockBlock({
		id: 'b6',
		type: 'link',
		title: 'My favourite film labs in Lisbon',
		url: 'https://example.com/labs',
		position: 5
	}),
	mockBlock({
		id: 'b7',
		type: 'link',
		title: 'Spring workshop waitlist',
		url: 'https://example.com/workshop',
		position: 6,
		isActive: false
	})
];
