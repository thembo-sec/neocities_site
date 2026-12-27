<script lang="ts">
    import { img } from "$lib/components";
    interface Props {
        children?: import('svelte').Snippet;
    }

    let { children }: Props = $props();
    export { img };
</script>

{@render children?.()}
