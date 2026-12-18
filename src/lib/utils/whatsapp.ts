/**
 * The 10-digit Indian mobile number in any common format, e.g. `+91 98765 43210` or
 * `09876543210`, or null when it isn't one.
 */
export function indianMobile(number: string): string | null {
	return /^(?:0091|91|0)?([6-9]\d{9})$/.exec(number.replace(/\D/g, ''))?.[1] ?? null;
}

/** Accepts an Indian mobile number in any common format, e.g. `+91 98765 43210` or `09876543210`. */
export function buildWhatsAppLink(number: string, message: string): string {
	const mobile = indianMobile(number);
	if (!mobile) throw new RangeError('Not a valid Indian mobile number');

	return `https://wa.me/91${mobile}?text=${encodeURIComponent(message)}`;
}
