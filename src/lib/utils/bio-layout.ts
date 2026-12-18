import type { Block } from '#lib/types/index.ts';

export type BlockLayout = 'featured' | 'grid' | 'row' | 'full';

/**
 * Places blocks in a 2-column grid, keeping their order. The first product is featured, later ones
 * pair up, and a product left without a neighbour becomes a full-width row so no cell stays empty.
 */
export function layoutBlocks<T extends Pick<Block, 'type'>>(
	blocks: T[]
): { block: T; layout: BlockLayout }[] {
	let hasFeatured = false;
	let isSecondInPair = false;

	return blocks.map((block, i) => {
		if (block.type !== 'product') return { block, layout: 'full' };
		if (!hasFeatured) {
			hasFeatured = true;
			return { block, layout: 'featured' };
		}
		if (isSecondInPair) {
			isSecondInPair = false;
			return { block, layout: 'grid' };
		}
		isSecondInPair = blocks[i + 1]?.type === 'product';
		return { block, layout: isSecondInPair ? 'grid' : 'row' };
	});
}
