<script lang="ts">
	interface Props {
		src: string;
		alt: string;
	}

	let { src, alt }: Props = $props();
</script>

<enhanced:img {src} {alt} loading="lazy" style="float: right" />
