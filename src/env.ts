import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	// PUBLIC_SITE_URL is optional; an empty value disables the canonical URL.
	PUBLIC_SITE_URL: { public: true, schema: (input) => input ?? '' },
	PUBLIC_SANITY_PROJECT_ID: { public: true, static: true },
	PUBLIC_SANITY_DATASET: { public: true, static: true }
});
