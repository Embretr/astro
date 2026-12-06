import type { RSSOptions } from './index.js';

/** Normalize URL to its canonical form */
export function createCanonicalURL(
	url: string,
	trailingSlash?: RSSOptions['trailingSlash'],
	base?: string,
): string {
	// Only the path is normalized; the query string and fragment are kept as-is
	const suffixIndex = url.search(/[?#]/);
	const path = suffixIndex === -1 ? url : url.slice(0, suffixIndex);
	const suffix = suffixIndex === -1 ? '' : url.slice(suffixIndex);

	let pathname = path.replace(/\/index.html$/, ''); // index.html is not canonical
	if (!getUrlExtension(path)) {
		// add trailing slash if there’s no extension or `trailingSlash` is true
		pathname = pathname.replace(/\/*$/, '/');
	}

	pathname = pathname.replace(/\/+/g, '/'); // remove duplicate slashes (URL() won’t)

	let canonicalUrl = new URL(pathname, base).href;
	if (trailingSlash === false) {
		// remove the trailing slash
		canonicalUrl = canonicalUrl.replace(/\/*$/, '');
	}
	return suffix ? new URL(suffix, canonicalUrl).href : canonicalUrl;
}

/** Check if a URL is already valid */
export function isValidURL(url: string): boolean {
	try {
		new URL(url);
		return true;
	} catch {}
	return false;
}

function getUrlExtension(url: string) {
	const lastDot = url.lastIndexOf('.');
	const lastSlash = url.lastIndexOf('/');
	return lastDot > lastSlash ? url.slice(lastDot + 1) : '';
}
