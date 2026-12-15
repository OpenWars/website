<script>
	import IconArrowUpRight from '@tabler/icons-svelte/icons/arrow-up-right';

	let { data } = $props();
	const entries = $derived(
		Object.entries(data.posts).sort(
			(yearEntryA, yearEntryB) => parseInt(yearEntryB[0]) - parseInt(yearEntryA[0])
		)
	);
</script>

<section class="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-20">
	<div class="mb-12 max-w-2xl">
		<h1 class="display-title mt-2 text-4xl text-white md:text-5xl">OpenWars News Archive</h1>
		<p class="mt-3 text-sm leading-relaxed text-zinc-400 md:text-base">
			OpenWars has a lot of story and even more to tell. You can find all posts here. Click on a
			title to open it.
		</p>
	</div>

	{#each entries as year}
		<div class="mb-10 last:mb-0">
			<div class="mb-4 flex items-center gap-4">
				<h2 class=" text-2xl font-medium uppercase tracking-wider text-white">
					{year[0]}
				</h2>
				<span class="h-px flex-1 bg-line"></span>
				<span class="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-zinc-400">
					{year[1].length}
					{year[1].length === 1 ? 'briefing' : 'briefings'}
				</span>
			</div>

			<div class="space-y-3">
				{#each year[1] as post}
					<article
						class="group relative overflow-hidden rounded-sm border border-line bg-panel/70 transition hover:border-brand/50 hover:bg-panel-2/70"
					>
						<span
							class="absolute inset-y-0 left-0 w-0.5 bg-brand opacity-0 transition group-hover:opacity-100"
							aria-hidden="true"
						></span>
						<div class="p-5 md:p-6">
							<p class="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-brand-bright">
								Posted by {post.author} · {post.date}
							</p>
							<h3 class="mt-2 text-xl font-medium uppercase tracking-wide text-white md:text-2xl">
								<a
									class="transition group-hover:text-brand-bright after:absolute after:inset-0"
									href={post.link}>{post.title}</a
								>
							</h3>
							<p class="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">
								{post.description}
							</p>
						</div>
						<IconArrowUpRight
							class="pointer-events-none absolute right-5 top-5 h-4 w-4 text-zinc-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-bright"
						/>
					</article>
				{/each}
			</div>
		</div>
	{/each}
</section>
