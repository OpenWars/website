<script>
	import IconDiscord from '@tabler/icons-svelte/icons/brand-discord';
	import IconGithub from '@tabler/icons-svelte/icons/brand-github';
	import IconArrowRight from '@tabler/icons-svelte/icons/arrow-right';

	const discordInvite = 'https://discord.gg/g5twuMG44e';
</script>

<section class="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
	<div class="max-w-2xl">
		<h1 class="display-title mt-2 text-4xl text-white md:text-5xl">OpenWars Community</h1>
		<p class="mt-3 text-sm leading-relaxed text-zinc-400 md:text-base">
			Play and chat with other OpenWars' players!
		</p>
	</div>

	<div class="mt-10 grid items-start gap-6 lg:grid-cols-[380px_1fr]">
		<div class="rounded-sm border border-line bg-panel/70 p-4">
			<div class="mb-3 flex items-center gap-2">
				<span class="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-bright"></span>
				<span class="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-brand-bright">
					Live comms
				</span>
			</div>
			<iframe
				src="https://discord.com/widget?id=1279345204452917269&theme=dark"
				title="Discord Widget"
				width="350"
				height="500"
				sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
				class="mx-auto block w-full max-w-[350px] rounded-sm border border-line"
			></iframe>
		</div>

		<div class="rounded-sm border border-line bg-panel/70 p-6 md:p-8">
			<span
				class="flex h-12 w-12 items-center justify-center rounded-sm border border-[#5865F2]/40 bg-[#5865F2]/15 text-[#7983f5]"
			>
				<IconDiscord class="h-7 w-7" />
			</span>
			<h2 class="mt-5 text-2xl font-medium uppercase tracking-wide text-white md:text-3xl">
				Join the conversation
			</h2>
			<p class="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400 md:text-base">
				Coordinate with other advisors, share custom maps, report bugs, and follow development in
				real time. The Discord server is the fastest way to reach the team.
			</p>

			<div class="mt-6 flex flex-col gap-3 sm:flex-row">
				<a class="btn btn-primary" href={discordInvite} rel="noopener noreferrer">
					<IconDiscord class="h-4 w-4" />
					Join Discord
				</a>
				<a class="btn btn-secondary" href="https://github.com/OpenWars" rel="noopener noreferrer">
					<IconGithub class="h-4 w-4" />
					View GitHub
				</a>
			</div>

			<div class="mt-8 flex items-start gap-3 border-t border-line pt-6">
				<IconArrowRight class="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" />
				<p class="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-zinc-500">
					More communities coming soon.
				</p>
			</div>
		</div>
	</div>
</section>
