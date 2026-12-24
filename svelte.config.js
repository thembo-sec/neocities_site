import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex, escapeSvelte } from "mdsvex";
import { enhancedImages } from 'mdsvex-enhanced-images';
import { defaultResolverFactory } from 'mdsvex-enhanced-images'
import { join } from 'path';
import remarkToc from 'remark-toc'
import rehypeSlug from 'rehype-slug'

import { createHighlighter } from 'shiki';

/** @type {import('mdsvex').MdsvexOptions} */
const mdsvexOptions = {
	// TODO(mdsvex-migrate): remarkPlugins is gone, remove it and its imports once each plugin has a replacement. See https://mdsvex.com/docs#coming-from-remark-and-rehype-plugins
	// TODO(mdsvex-migrate): remarkPlugins is gone, remove it and its imports once each plugin has a replacement. See https://mdsvex.com/docs#coming-from-remark-and-rehype-plugins
	// TODO(mdsvex-migrate): remarkPlugins is gone, remove it and its imports once each plugin has a replacement. See https://mdsvex.com/docs#coming-from-remark-and-rehype-plugins
	remarkPlugins: [
		[enhancedImages,
		{
			resolve: defaultResolverFactory((path) =>
				join('static', 'images', path)
			)
		}],
		[remarkToc, { tight: true }]
	],
	// TODO(mdsvex-migrate): rehypePlugins is gone, remove it and its imports once each plugin has a replacement. See https://mdsvex.com/docs#coming-from-remark-and-rehype-plugins
	// TODO(mdsvex-migrate): rehypePlugins is gone, remove it and its imports once each plugin has a replacement. See https://mdsvex.com/docs#coming-from-remark-and-rehype-plugins
	// TODO(mdsvex-migrate): rehypePlugins is gone, remove it and its imports once each plugin has a replacement. See https://mdsvex.com/docs#coming-from-remark-and-rehype-plugins
	rehypePlugins: [ rehypeSlug
	],
	extensions: ['.md'],
	highlight: {
		// TODO(mdsvex-migrate): pass a synchronous highlighter as `highlight` itself, returning plain HTML without escapeSvelte or {@html}. See https://mdsvex.com/docs#syntax-highlighting-in-0x
		// TODO(mdsvex-migrate): pass a synchronous highlighter as `highlight` itself, returning plain HTML without escapeSvelte or {@html}. See https://mdsvex.com/docs#syntax-highlighting-in-0x
		// TODO(mdsvex-migrate): pass a synchronous highlighter as `highlight` itself, returning plain HTML without escapeSvelte or {@html}. See https://mdsvex.com/docs#syntax-highlighting-in-0x
		highlighter: async (code, lang = "text") => {
			const highlighter = await createHighlighter({
				themes: ['catppuccin-macchiato'],
				langs: ['javascript', 'typescript', 'python']
			})
			await highlighter.loadLanguage('javascript', 'typescript', 'python')
			const html = escapeSvelte(highlighter.codeToHtml(code, { lang, theme: 'catppuccin-macchiato' }))
			return `{@html \`${html}\` }`
		}
	},
	templates: {
		default: './src/mdsvex.svelte'
	},
	heading_ids: true,
	smart_punctuation: true
}

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://kit.svelte.dev/docs/integrations#preprocessors
	// for more information about preprocessors
	preprocess: [vitePreprocess(), mdsvex(mdsvexOptions),],

	extensions: ['.svelte', '.md'],

	kit: {
		adapter: adapter({
			// default options are shown. On some platforms
			// these options are set automatically — see below
			pages: 'build',
			assets: 'build',
			fallback: null,
			precompress: false,
			strict: true
		}),
		prerender: {
			handleHttpError: 'warn',
		}
	}

};

export default config;