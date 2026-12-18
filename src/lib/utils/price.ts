/** Amount is in the currency's minor unit (cents, paise), like `blocks.price`. */
export function formatPrice(amount: number, currency: string): string {
	// shortcut: assumes 100 minor units, add a per-currency divisor before supporting JPY and similar.
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency,
		trailingZeroDisplay: 'stripIfInteger'
	}).format(amount / 100);
}
