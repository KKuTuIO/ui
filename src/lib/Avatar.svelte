<script>
    /**
     * A profile picture. With no picture it draws the nickname's first letter on a colour taken from the seed, so nothing is
     * requested from another site (the old avatars came from a third-party service that was sent the profile id).
     * @type {{src?: string|null, name?: string, seed?: string, size?: number, class?: string, onfail?: () => void}}
     */
    let {src = null, name = '', seed = '', size = 40, class: cls = '', onfail = () => {}} = $props();

    const hues = [142, 160, 175, 195, 215, 85, 110, 35];
    const hue = $derived(hues[[...String(seed || name)].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % hues.length]);
    const letter = $derived([...String(name).trim()][0]?.toUpperCase() || '?');
    let failed = $state(false);
    $effect(() => { src; failed = false; });
</script>

{#if src && !failed}
    <img {src} alt="" width={size} height={size} referrerpolicy="no-referrer" onerror={() => { failed = true; onfail(); }}
         class="shrink-0 rounded-full object-cover {cls}" style="width:{size}px;height:{size}px"/>
{:else}
    <span aria-hidden="true" class="grid shrink-0 select-none place-items-center rounded-full font-extrabold text-white {cls}"
          style="width:{size}px;height:{size}px;font-size:{size * 0.42}px;background:hsl({hue} 45% 38%)">{letter}</span>
{/if}
