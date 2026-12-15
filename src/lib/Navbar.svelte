<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import IconMenu2 from '@tabler/icons-svelte/icons/menu-2';
	import IconX from '@tabler/icons-svelte/icons/x';
	import IconDownload from '@tabler/icons-svelte/icons/download';

	const links = [
		['News', '/news'],
		['Download', '/download'],
		['Community', '/community'],
		['Resources', '/resources']
	];

	const navLinks = links.filter((link) => link[1] !== '/download');

	let menuOpen = $state(false);

	const isActive = (href: string) =>
		page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);

	afterNavigate(() => {
		menuOpen = false;
	});
</script>

<svelte:window
	onkeydown={(event) => {
		if (event.key === 'Escape') menuOpen = false;
	}}
/>

<header class="sticky top-0 z-50 border-b border-line/80 bg-panel/75 backdrop-blur-md">
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
		<a href="/" class="group flex items-center gap-2.5" aria-label="OpenWars home">
			<img
				src="https://raw.githubusercontent.com/OpenWars/branding/main/owlogo-only.png"
				alt=""
				width={36}
				height={36}
				class="h-9 w-9 object-contain transition duration-200 group-hover:scale-105"
			/>
			<span class="flex flex-col leading-none">
				<span class=" text-xl font-semibold uppercase tracking-[0.14em] text-white">OpenWars</span>
			</span>
		</a>

		<nav class="hidden items-center gap-1 md:flex" aria-label="Main navigation">
			{#each navLinks as link}
				<a
					href={link[1]}
					aria-current={isActive(link[1]) ? 'page' : undefined}
					class={`relative px-3 py-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] transition ${
						isActive(link[1]) ? 'text-white' : 'text-zinc-400 hover:text-white'
					}`}
				>
					{link[0]}
					{#if isActive(link[1])}
						<span class="absolute inset-x-3 -bottom-0.5 h-0.5 bg-brand-bright"></span>
					{/if}
				</a>
			{/each}
			<a
				href="/download"
				aria-current={isActive('/download') ? 'page' : undefined}
				class="btn btn-primary ml-2 !px-4 !py-2 !text-sm"
			>
				<IconDownload class="h-4 w-4" />
				Download
			</a>
		</nav>

		<button
			type="button"
			class="-mr-2 flex h-10 w-10 items-center justify-center rounded-sm border border-line bg-panel/70 text-zinc-300 transition hover:border-zinc-500 hover:text-white md:hidden"
			aria-label={menuOpen ? 'Close menu' : 'Open menu'}
			aria-expanded={menuOpen}
			aria-controls="mobile-menu"
			onclick={() => (menuOpen = !menuOpen)}
		>
			{#if menuOpen}
				<IconX class="h-5 w-5" />
			{:else}
				<IconMenu2 class="h-5 w-5" />
			{/if}
		</button>
	</div>

	{#if menuOpen}
		<nav
			id="mobile-menu"
			class="border-t border-line bg-ink/95 md:hidden"
			aria-label="Mobile navigation"
		>
			<ul class="mx-auto max-w-6xl px-4 py-2">
				{#each links as link}
					<li>
						<a
							href={link[1]}
							aria-current={isActive(link[1]) ? 'page' : undefined}
							class={`flex items-center justify-between border-b border-line/60 px-2 py-3.5 font-mono text-sm uppercase tracking-[0.14em] transition last:border-b-0 ${
								isActive(link[1]) ? 'text-brand-bright' : 'text-zinc-400 hover:text-white'
							}`}
						>
							{link[0]}
							{#if link[1] === '/download'}
								<IconDownload class="h-4 w-4" />
							{/if}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	{/if}
</header>
