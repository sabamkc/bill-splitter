/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// The app is served from https://<owner>.github.io/bill-splitter/
const BASE_PATH = '/bill-splitter/'

// Production Content Security Policy. The app loads nothing from third-party origins.
// Note: frame-ancestors and HSTS cannot be set from a <meta> tag or by GitHub Pages.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const CHARSET_TAG = '<meta charset="UTF-8" />'

/**
 * Injects the CSP <meta> tag into index.html for production builds only. The tag goes straight
 * after the charset declaration, which must stay first in <head>. If the anchor is missing the
 * build fails, so the page can never ship without its policy.
 */
function contentSecurityPolicy(): Plugin {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        if (!html.includes(CHARSET_TAG)) {
          throw new Error(`index.html must contain ${CHARSET_TAG} so the CSP can be injected`)
        }
        const policyTag = `<meta http-equiv="Content-Security-Policy" content="${CONTENT_SECURITY_POLICY}" />`
        return html.replace(CHARSET_TAG, `${CHARSET_TAG}\n    ${policyTag}`)
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: BASE_PATH,
  plugins: [react(), contentSecurityPolicy()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/main.tsx', 'src/test/**'],
      thresholds: {
        lines: 90,
        functions: 90,
        branches: 85,
        statements: 90,
      },
    },
  },
})
