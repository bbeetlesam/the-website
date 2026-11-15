// These are utils that related to navigations.
// People needs navigations. Not always, but often is, isn't it?

import type { RouteId } from '$app/types';
import { NAV_ROUTES, type NavRouteKey } from '#lib/data/navigations.ts';

/** Resolve a page-link identifier key to {@link NAV_ROUTES}. */
export function getPageRoute(id: string): RouteId {
	if (!Object.hasOwn(NAV_ROUTES, id)) {
		throw new Error(`Page link "${id}" has no route defined in NAV_ROUTES.`);
	}

	return NAV_ROUTES[id as NavRouteKey];
}
