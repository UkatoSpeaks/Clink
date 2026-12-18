/** Amount is in paise, like `blocks.price`. Without one, the payer enters it in their UPI app. */
export function buildUpiLink(
	upiId: string,
	name: string,
	amountInPaise?: number | null,
	note?: string | null
): string {
	// Some UPI apps don't decode %40, and a raw @ is valid in a query string.
	const params = [`pa=${encodeURIComponent(upiId).replace('%40', '@')}`];
	params.push(`pn=${encodeURIComponent(name)}`);

	if (amountInPaise != null) {
		if (!Number.isInteger(amountInPaise) || amountInPaise <= 0) {
			throw new RangeError('UPI amount must be a positive whole number of paise');
		}
		params.push(`am=${(amountInPaise / 100).toFixed(2)}`);
	}
	params.push('cu=INR');
	if (note) params.push(`tn=${encodeURIComponent(note)}`);

	return `upi://pay?${params.join('&')}`;
}
