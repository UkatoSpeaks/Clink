/** Accepts an Indian mobile number in any common format, e.g. `+91 98765 43210` or `09876543210`. */
export function buildWhatsAppLink(number: string, message: string): string {
	const mobile = /^(?:0091|91|0)?([6-9]\d{9})$/.exec(number.replace(/\D/g, ''))?.[1];
	if (!mobile) throw new RangeError('Not a valid Indian mobile number');

	return `https://wa.me/91${mobile}?text=${encodeURIComponent(message)}`;
}
