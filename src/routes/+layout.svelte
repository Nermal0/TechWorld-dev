<script lang="ts">
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';
	import favicon from '$lib/assets/favicon.svg';
	import 'bootstrap/dist/css/bootstrap.min.css';
	// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
	onMount(async() => {
		await import('bootstrap');
		await import('aframe');
	})
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
