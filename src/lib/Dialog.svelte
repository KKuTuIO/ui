<script>
	import { fade, scale } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import Icon from './Icon.svelte';
	import { ms } from './motion.js';

	/**
	 * A modal on the native <dialog>: focus is trapped and returned, Escape closes it, and the page behind is inert.
	 * @typedef {Object} Props
	 * @property {boolean} [open]
	 * @property {string} title Read by screen readers; shown in the header unless `hideTitle`.
	 * @property {boolean} [hideTitle]
	 * @property {string} [closeLabel]
	 * @property {boolean} [wide]
	 * @property {boolean} [dismissible] false keeps it open on Escape and backdrop clicks (a step that must be answered).
	 * @property {() => void} [onclose]
	 * @property {import('svelte').Snippet} [children]
	 * @property {import('svelte').Snippet} [footer]
	 */

	/** @type {Props} */
	let { open = false, title, hideTitle = false, closeLabel = '닫기', wide = false, dismissible = true, onclose = () => {}, children, footer } = $props();

	const uid = $props.id();

	/** @param {HTMLDialogElement} node */
	function modal(node) {
		node.showModal();
		return { destroy: () => node.open && node.close() };
	}

	function cancel(event) {
		event.preventDefault(); // we unmount through `open`, so the outro can play
		if (dismissible) onclose();
	}

	function backdrop(event) {
		if (dismissible && event.target === event.currentTarget) onclose();
	}
</script>

{#if open}
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
	<dialog
		use:modal
		class="kk-dialog kk-card {wide ? 'kk-dialog-wide' : ''}"
		aria-labelledby="{uid}-title"
		oncancel={cancel}
		onclick={backdrop}
		in:scale={{ start: 0.96, duration: ms('base'), easing: cubicOut }}
		out:fade={{ duration: ms('fast') }}
	>
		<header class="kk-dialog-head">
			<h2 id="{uid}-title" class={hideTitle ? 'sr-only' : ''}>{title}</h2>
			{#if dismissible}
				<button type="button" class="kk-dialog-close" aria-label={closeLabel} onclick={onclose}>
					<Icon name="close" size={22} />
				</button>
			{/if}
		</header>
		<div class="kk-dialog-body">{@render children?.()}</div>
		{#if footer}<footer class="kk-dialog-foot">{@render footer()}</footer>{/if}
	</dialog>
{/if}
