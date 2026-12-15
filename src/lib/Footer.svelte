<script lang="ts">
	import IconGithub from '@tabler/icons-svelte/icons/brand-github';
	import IconDiscord from '@tabler/icons-svelte/icons/brand-discord';
	import IconTwitter from '@tabler/icons-svelte/icons/brand-twitter';
	import IconYoutube from '@tabler/icons-svelte/icons/brand-youtube';
	import IconDownload from '@tabler/icons-svelte/icons/download';
	import IconArrowRight from '@tabler/icons-svelte/icons/arrow-right';

	const links = [
		['News', '/news'],
		['Download', '/download'],
		['Community', '/community'],
		['Resources', '/resources']
	];

	const socials = [
		['GitHub', 'https://github.com/OpenWars', IconGithub, 'text-white'],
		['Discord', 'https://discord.gg/g5twuMG44e', IconDiscord, 'text-[#5865F2]'],
		['Twitter', '#', IconTwitter, 'text-[#1DA1F2]'],
		['YouTube', '#', IconYoutube, 'text-[#FF0000]']
	] as const;

	const year = new Date().getFullYear();
</script>

<div>
	<section class="mx-auto mt-14 max-w-6xl px-4 sm:px-6 md:mt-20">
		<div
			class="relative overflow-hidden rounded-sm border border-brand/30 bg-linear-to-br from-brand-dark via-[#2c421d] to-ink"
		>
			<div
				class="pointer-events-none absolute inset-0 bg-[url('/camo_pattern.png')] bg-[length:320px] opacity-40"
				aria-hidden="true"
			></div>
			<div
				class="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand/25 blur-3xl"
				aria-hidden="true"
			></div>
			<div
				class="relative z-10 flex flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10 md:py-10"
			>
				<div>
					<h2 class="display-title mt-2 text-3xl text-white md:text-4xl">
						Your mission starts now.
					</h2>
				</div>
				<a class="btn btn-primary shrink-0" href="/download">
					<IconDownload class="h-4 w-4" />
					Download now
				</a>
			</div>
		</div>
	</section>

	<footer class="mt-14 border-t border-line bg-panel/70 md:mt-20">
		<div
			class="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] md:py-14"
		>
			<div>
				<a href="/" class="inline-flex items-center gap-3" aria-label="OpenWars home">
					<img
						src="https://raw.githubusercontent.com/OpenWars/branding/main/owlogo-only.png"
						alt=""
						width={48}
						height={48}
						class="h-12 w-12 object-contain"
					/>
					<span class="flex flex-col leading-none">
						<span class=" text-2xl font-semibold uppercase tracking-[0.14em] text-white"
							>OpenWars</span
						>
					</span>
				</a>
				<p class="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
					A free and open-source reimagining of turn-based tactics, built with and for the
					community.
				</p>
			</div>

			<div>
				<h3 class="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-zinc-400">Navigate</h3>
				<ul class="mt-4 space-y-3">
					{#each links as link}
						<li>
							<a
								class="group inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
								href={link[1]}
							>
								<span class="h-px w-0 bg-brand-bright transition-all duration-200 group-hover:w-4"
								></span>
								{link[0]}
							</a>
						</li>
					{/each}
				</ul>
			</div>

			<div>
				<h3 class="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-zinc-400">Comms</h3>
				<ul class="mt-4 space-y-3">
					{#each socials as social}
						{@const SvelteComponent = social[2]}
						<li>
							<a
								class="group flex items-center gap-3 text-sm text-zinc-400 transition hover:text-white"
								href={social[1]}
								rel="noopener noreferrer"
							>
								<span
									class="flex h-8 w-8 items-center justify-center rounded-sm border border-panel-2 bg-panel transition group-hover:border-brand/50 group-hover:bg-panel-2"
								>
									<SvelteComponent class="h-4 w-4 {social[3]}" />
								</span>
								{social[0]}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<div class="border-t border-line/70">
			<div
				class="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-6"
			>
				<p>&copy; {year} OpenWars Mantainers and the Community</p>
				<div class="flex flex-wrap items-center gap-x-4 gap-y-2">
					<a class="transition hover:text-brand-bright" href="/legal">Legal notices</a>
				</div>
			</div>
		</div>
	</footer>
</div>
