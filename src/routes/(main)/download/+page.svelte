<script lang="ts">
	import IconWindows from '@tabler/icons-svelte/icons/brand-windows';
	import IconUbuntu from '@tabler/icons-svelte/icons/brand-ubuntu';
	import IconWarning from '@tabler/icons-svelte/icons/alert-triangle-filled';
	import IconInfo from '@tabler/icons-svelte/icons/info-circle';
	import IconDownload from '@tabler/icons-svelte/icons/download';
	import IconPackage from '@tabler/icons-svelte/icons/package';
	import IconShieldCheck from '@tabler/icons-svelte/icons/shield-check';
	import { onMount } from 'svelte';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	type Platform = 'windows' | 'linux';

	interface PlatformConfig {
		name: string;
		icon: any;
		color: string;
		label: string;
		additional?: string;
		download: {
			stable: { version: string; url: string };
			testing: { version: string; url: string };
		};
	}

	const platforms: Record<Platform, PlatformConfig> = {
		windows: {
			name: 'Windows',
			icon: IconWindows,
			color: 'text-blue-400',
			label: 'OpenWars works best on computers running Windows 8 or later that support OpenGL 3+',
			additional: '32-bit binaries are not distributed but should work. Build them manually.',
			download: {
				stable: {
					// svelte-ignore state_referenced_locally
					version: data.windows.stable.version,
					// svelte-ignore state_referenced_locally
					url: data.windows.stable.url as string
				},
				testing: {
					// svelte-ignore state_referenced_locally
					version: data.windows.testing.version,
					// svelte-ignore state_referenced_locally
					url: data.windows.testing.url as string
				}
			}
		},
		linux: {
			name: 'Linux',
			icon: IconUbuntu,
			color: 'text-orange-400',
			label:
				'OpenWars is distributed as portable AppImages that should work on modern x64-bit Linux distributions',
			download: {
				stable: {
					// svelte-ignore state_referenced_locally
					version: data.linux.stable.version,
					// svelte-ignore state_referenced_locally
					url: data.linux.stable.url as string
				},
				testing: {
					// svelte-ignore state_referenced_locally
					version: data.linux.testing.version,
					// svelte-ignore state_referenced_locally
					url: data.linux.testing.url as string
				}
			}
		}
	};

	let active = $state<Platform>('windows');
	const activePlatform = $derived(platforms[active]);

	onMount(() => {
		active = window.navigator.platform.includes('Win') ? 'windows' : 'linux';
	});
</script>

<section class="mx-auto max-w-6xl px-4 pt-14 sm:px-6 md:pt-20">
	<div class="max-w-2xl">
		<h1 class="display-title mt-2 text-4xl text-white md:text-5xl lg:text-6xl">
			Downloads for OpenWars
		</h1>
		<p class="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 md:text-base">
			OpenWars is available for most modern operating systems. Downloads are split in two parts.
		</p>
	</div>
</section>

<div class="mx-auto mt-10 grid max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-2">
	<div class="rounded-sm border border-line bg-panel/70 p-5 md:p-6">
		<div class="flex items-center gap-3">
			<span
				class="flex h-9 w-9 items-center justify-center rounded-sm border border-brand/40 bg-brand/10 text-brand-bright"
			>
				<IconPackage class="h-5 w-5" />
			</span>
			<h2 class=" text-xl font-medium uppercase tracking-wide text-white">Which build?</h2>
		</div>
		<p class="mt-4 text-sm text-zinc-400">
			Two builds are available, depending on how you want to play:
		</p>
		<ul class="mt-3 space-y-3 text-sm">
			<li class="flex gap-3 text-zinc-400">
				<span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-bright"></span>
				<span>
					<strong class="font-semibold text-zinc-200">Stable</strong> is recommended for most players
					who want to play multiplayer or a stable game.
				</span>
			</li>
			<li class="flex gap-3 text-zinc-400">
				<span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"></span>
				<span>
					<strong class="font-semibold text-zinc-200">Testing</strong> provides a preview of latest improvements
					and features for players who want to help test and shape the future of OpenWars, beware, they
					might be full of bugs.
				</span>
			</li>
		</ul>
	</div>

	<div class="rounded-sm border border-line bg-panel/70 p-5 md:p-6">
		<div class="flex items-center gap-3">
			<span
				class="flex h-9 w-9 items-center justify-center rounded-sm border border-brand/40 bg-brand/10 text-brand-bright"
			>
				<IconShieldCheck class="h-5 w-5" />
			</span>
			<h2 class=" text-xl font-medium uppercase tracking-wide text-white">
				Licensing and game assets.
			</h2>
		</div>
		<p class="mt-4 text-sm leading-relaxed text-zinc-400">
			The OpenWars engine is free/libre (as in "free speech") and open source software under the GPL
			license. The game does not require original game assets. Distributed assets are under a
			Creative Commons license. See
			<a
				class="font-semibold text-brand-bright underline decoration-brand decoration-2 underline-offset-4"
				href="/legal">legal notice.</a
			>
		</p>
	</div>
</div>

<div class="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
	<div class="rounded-sm border border-line bg-panel/60 p-2">
		<div class="grid grid-cols-2 gap-2" role="tablist" aria-label="Choose your platform">
			{#each Object.entries(platforms) as [key, platform]}
				<button
					type="button"
					role="tab"
					id={`tab-${key}`}
					aria-selected={active === key}
					aria-controls="download-panel"
					class={`flex items-center justify-center gap-2.5 rounded-sm px-4 py-3.5  text-base uppercase tracking-wider transition ${
						active === key
							? 'bg-brand-strong text-white shadow-lg shadow-brand/20'
							: 'text-zinc-400 hover:bg-panel-2 hover:text-white'
					}`}
					onclick={() => {
						active = key as Platform;
					}}
				>
					<platform.icon class="h-5 w-5 {active === key ? 'text-white' : platform.color}" />
					{platform.name}
				</button>
			{/each}
		</div>
	</div>

	<div
		id="download-panel"
		class="mt-4 rounded-sm border border-line bg-panel/80"
		role="tabpanel"
		aria-labelledby={`tab-${active}`}
	>
		<div
			class="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6"
		>
			<div class="flex items-center gap-3">
				<activePlatform.icon class="h-6 w-6 {activePlatform.color}" />
				<h2 class=" text-xl font-medium uppercase tracking-wider text-white">
					{activePlatform.name}
				</h2>
			</div>
		</div>

		<div class="p-5 md:p-6">
			<div
				class="mb-6 flex items-start gap-3 rounded-sm border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100"
			>
				<IconWarning class="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
				<p>
					Currently, everything is under construction and we don't provide any playable builds yet.
					To test the current state of the game, refer to our GitHub and follow the build
					instructions.
				</p>
			</div>

			<p class="mb-5 text-sm text-zinc-400">{platforms[active].label}</p>

			<div class="grid gap-4 md:grid-cols-2">
				<a
					class="group relative flex flex-col overflow-hidden rounded-sm border border-brand/50 bg-brand/15 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:bg-brand/25"
					href={platforms[active].download.stable.url}
				>
					<div class="flex flex-wrap items-center justify-between gap-2">
						<h3 class=" text-lg font-medium uppercase tracking-wider text-white">
							Download Stable
						</h3>
						<span
							class="rounded-sm border border-brand/40 bg-ink/40 px-2 py-0.5 font-mono text-[0.65rem] text-brand-bright"
						>
							{platforms[active].download.stable.version}
						</span>
					</div>
					<p class="mt-2 text-xs text-zinc-400">Recommended for most players.</p>
					<span
						class="mt-5 inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brand-bright"
					>
						<IconDownload class="h-4 w-4 transition group-hover:translate-y-0.5" />
						Download
					</span>
				</a>

				<a
					class="group relative flex flex-col overflow-hidden rounded-sm border border-amber-400/40 bg-amber-400/10 p-5 pt-6 transition duration-200 hover:-translate-y-0.5 hover:border-amber-300/70 hover:bg-amber-400/15"
					href={platforms[active].download.testing.url}
				>
					<span class="hazard-stripe absolute inset-x-0 top-0 h-1.5 bg-amber-400" aria-hidden="true"
					></span>
					<div class="flex flex-wrap items-center justify-between gap-2">
						<h3 class=" text-lg font-medium uppercase tracking-wider text-amber-50">
							Download Testing
						</h3>
						<span
							class="rounded-sm border border-amber-400/40 bg-ink/40 px-2 py-0.5 font-mono text-[0.65rem] text-amber-200"
						>
							{platforms[active].download.testing.version}
						</span>
					</div>
					<p class="mt-2 text-xs text-amber-100/70">Preview build. May contain bugs.</p>
					<span
						class="mt-5 inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-amber-200"
					>
						<IconDownload class="h-4 w-4 transition group-hover:translate-y-0.5" />
						Download
					</span>
				</a>
			</div>

			{#if platforms[active].additional}
				<div
					class="mt-5 flex items-start gap-3 rounded-sm border border-sky-400/30 bg-sky-400/10 p-4 text-sm text-sky-100"
				>
					<IconInfo class="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
					<p>{platforms[active].additional}</p>
				</div>
			{/if}
		</div>
	</div>
</div>
