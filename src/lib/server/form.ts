/** A text field from a submitted form. Anything else, such as a file, counts as empty. */
export function textField(form: FormData, name: string): string {
	const value = form.get(name);
	return typeof value === 'string' ? value.trim() : '';
}
