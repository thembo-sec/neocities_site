<script lang="ts">
	import SvelteMarkdown from 'svelte-markdown';

	interface Props {
		pageSource?: string;
	}

	let { pageSource = '' }: Props = $props();
</script>

<SvelteMarkdown source={pageSource}></SvelteMarkdown>
