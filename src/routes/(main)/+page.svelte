<script>
	import IconDownload from '@tabler/icons-svelte/icons/download';
	import IconNews from '@tabler/icons-svelte/icons/news';
	import IconCheck from '@tabler/icons-svelte/icons/check';
	import IconArrowRight from '@tabler/icons-svelte/icons/arrow-right';
	import IconShieldCheck from '@tabler/icons-svelte/icons/shield-check';
	import IconUsers from '@tabler/icons-svelte/icons/users';

	let { data } = $props();

	const columns = [
		{
			icon: IconShieldCheck,
			title: 'Designed around modern expectations',
			items: [
				['Online multiplayer', 'with strong support for mods and custom maps.'],
				['Elo rankings', 'and leaderboards.'],
				['Updated', 'campaigns.'],
				['Native support', 'on Windows and Linux.']
			]
		},
		{
			icon: IconUsers,
			title: 'Built with community support',
			items: [
				['Fully', 'free/libre and open source software.'],
				['Community feedback', 'into updates and balance.'],
				['Player created', 'and curated custom maps.'],
				['Engine crafted', 'for making new strategy games.']
			]
		}
	];
</script>

<section class="relative overflow-hidden">
	<div class=" pointer-events-none absolute inset-0" aria-hidden="true"></div>

	<div
		class="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-16 pt-16 text-center sm:px-6 md:pb-24 md:pt-24"
	>
		<img
			src="https://raw.githubusercontent.com/OpenWars/branding/main/owlogo.png"
			alt="OpenWars logo"
			width={512}
			height={288}
			class="mt-8 h-auto w-full max-w-76 drop-shadow-[0_18px_45px_rgba(0,0,0,0.55)] sm:max-w-[24rem] md:mt-10 md:max-w-[27rem]"
		/>

		<h1 class="display-title mt-6 text-balance text-5xl text-white sm:text-6xl md:text-7xl">
			Welcome back, <span class="text-brand-bright">Advisor</span>
		</h1>

		<p class=" mt-5 max-w-xl text-balance text-base leading-relaxed text-zinc-400 md:text-lg">
			Command your forces in a modern take on the turn-based tactics you grew up with. Free, open
			source, and shaped by the players.
		</p>

		<div class=" mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<a class="btn btn-primary" href="/download">
				<IconDownload class="h-4 w-4" />
				Download now
			</a>
			<a class="btn btn-secondary" href="/news">
				<IconNews class="h-4 w-4" />
				Read the news
			</a>
		</div>
	</div>
</section>

<section class="mx-auto max-w-5xl px-4 pb-16 sm:px-6 md:pb-24">
	<div class="mb-10 text-center">
		<h2 class="display-title mt-2 text-3xl text-white md:text-4xl">Rebuilt for the modern era</h2>
	</div>

	<div class="relative">
		<div
			class="relative z-10 mx-auto -mb-px w-fit max-w-full border-x border-t border-panel-2 bg-panel px-6 py-2.5"
		>
			<span class="font-mono text-[0.62rem] uppercase tracking-[0.22em]"> What's new </span>
		</div>

		<div class="border border-panel-2 bg-panel/80 shadow-2xl shadow-black/30">
			<div class="grid md:grid-cols-2 md:divide-x md:divide-line">
				{#each columns as column}
					{@const ColumnIcon = column.icon}
					<div class="p-6 md:p-8">
						<div class="flex items-center gap-3">
							<span
								class="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-brand/40 bg-brand/10 text-brand-bright"
							>
								<ColumnIcon class="h-5 w-5" />
							</span>
							<h3 class=" text-lg font-medium uppercase tracking-wide text-white">
								{column.title}
							</h3>
						</div>
						<ul class="mt-5 space-y-3">
							{#each column.items as item}
								<li class="flex gap-3 text-sm leading-relaxed text-zinc-400">
									<IconCheck class="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" />
									<span>
										<strong class="font-semibold text-zinc-200">{item[0]}</strong>
										{item[1]}
									</span>
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<section class="mx-auto max-w-5xl px-4 pb-2 sm:px-6">
	<div class="overflow-hidden rounded-sm border border-line bg-panel/70">
		<div
			class="flex flex-col gap-3 border-b border-line bg-linear-to-r from-brand-dark/80 via-panel to-panel px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
		>
			<div class="flex items-center gap-3">
				<span class="h-2 w-2 animate-pulse rounded-full bg-brand-bright"></span>
				<h2 class=" text-lg font-medium uppercase tracking-wider text-white">Latest intel</h2>
			</div>
			<a
				class="group inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brand-bright transition hover:text-white"
				href="/news"
			>
				All briefings
				<IconArrowRight class="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
			</a>
		</div>

		<a class="group block p-6 transition hover:bg-panel-2/50 md:p-8" href="/news">
			<p class="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-zinc-400">
				Latest post · {data.metadata.author} · {data.metadata.date}
			</p>
			<h3
				class="mt-3 text-2xl font-medium uppercase tracking-wide text-white transition group-hover:text-brand-bright md:text-3xl"
			>
				{data.metadata.title}
			</h3>
			<p class="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-base">
				{data.metadata.description}
			</p>
			<span
				class="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brand-bright"
			>
				Read briefing
				<IconArrowRight class="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
			</span>
		</a>
	</div>
</section>
