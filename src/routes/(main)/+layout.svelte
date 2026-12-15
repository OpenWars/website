<script>
	import '../../styles.css';
	import Navbar from '$lib/Navbar.svelte';
	import Footer from '$lib/Footer.svelte';
	let { children } = $props();
</script>

<svelte:head>
	<title>OpenWars</title>
	<meta
		name="description"
		content="OpenWars is a free and open-source tactical turn-based strategy game. Play online, build maps, and shape the future of the battlefield."
	/>
	<meta property="og:site_name" content="OpenWars" />
	<meta property="og:type" content="website" />
	<meta property="og:description" content="Welcome back, Advisor. Your mission starts now." />
	<meta property="og:url" content="https://openwars.chimoteam.eu.org/" />
	<meta
		property="og:image"
		content="https://raw.githubusercontent.com/OpenWars/branding/main/owlogo.png"
	/>
	<meta property="theme-color" content="#243519" />
</svelte:head>

<main class="relative flex min-h-screen flex-col justify-between overflow-x-clip text-zinc-300">
	<div
		class="pointer-events-none fixed inset-0 bg-[url('/camo_pattern.png')] bg-[length:360px_360px] bg-repeat opacity-60"
		aria-hidden="true"
	></div>

	<div class="relative z-10 flex min-h-screen flex-col justify-between">
		<div>
			<Navbar />
			{@render children?.()}
		</div>
		<Footer />
	</div>
</main>
