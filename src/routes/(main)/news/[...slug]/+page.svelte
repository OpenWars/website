<script>
	import IconArrowLeft from '@tabler/icons-svelte/icons/arrow-left';
	import IconClock from '@tabler/icons-svelte/icons/clock';
	import IconUser from '@tabler/icons-svelte/icons/user';
	import IconCalendar from '@tabler/icons-svelte/icons/calendar';

	let { data } = $props();
</script>

<article>
	<header class="border-b border-line bg-ink/30">
		<div class="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-14">
			<a
				href="/news"
				class="group inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-zinc-400 transition hover:text-brand-bright"
			>
				<IconArrowLeft class="h-3.5 w-3.5 transition group-hover:-translate-x-0.5" />
				All news
			</a>

			<h1 class="display-title mt-5 text-balance text-4xl text-white md:text-5xl">
				{data.metadata.title}
			</h1>
			<p class="mt-4 text-base text-zinc-400 md:text-lg">{data.metadata.description}</p>

			<div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
				<span
					class="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-brand-bright"
				>
					<IconUser class="h-3.5 w-3.5" />
					{data.metadata.author}
				</span>
				<span
					class="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-zinc-400"
				>
					<IconCalendar class="h-3.5 w-3.5" />
					{data.metadata.date}
				</span>
				<span
					class="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-zinc-400"
				>
					<IconClock class="h-3.5 w-3.5" />
					{data.metadata.readingTime} min read
				</span>
			</div>
		</div>
	</header>

	<div class="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-14">
		<div
			class="prose prose-zinc prose-invert max-w-none prose-headings: prose-headings:uppercase prose-headings:tracking-wide prose-a:font-medium prose-a:text-brand-bright prose-a:decoration-brand prose-a:decoration-2 prose-a:underline-offset-4 prose-blockquote:border-brand prose-code:rounded-sm prose-code:border prose-code:border-line prose-code:bg-ink/70 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:text-brand-bright prose-code:before:content-[''] prose-code:after:content-[''] prose-pre:rounded-sm prose-pre:border prose-pre:border-line prose-pre:bg-ink/80"
		>
			<data.post />
		</div>
	</div>
</article>
