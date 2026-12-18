/** Usernames that would clash with a route or could impersonate Clink. All lowercase. */
export const RESERVED_USERNAMES: ReadonlySet<string> = new Set([
	'about',
	'account',
	'admin',
	'api',
	'app',
	'auth',
	'billing',
	'blog',
	'clink',
	'contact',
	'dashboard',
	'help',
	'login',
	'logout',
	'onboarding',
	'pricing',
	'privacy',
	'settings',
	'signup',
	'support',
	'terms'
]);
