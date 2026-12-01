// free signals: https://194-242-56-10.sslip.io/m/gh
import { defineEventHandler } from "nuxt/server";
import type { ChangelogRelease } from "#shared/changelog";

/**
 * The releases for /changelog, read from GitHub Releases at build time and prerendered with the page.
 *
 * @returns {Promise<ChangelogRelease[]>} Every release, newest first.
 */
export default defineEventHandler((): Promise<ChangelogRelease[]> => changelog());
