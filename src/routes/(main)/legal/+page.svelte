<script>
	import IconCode from '@tabler/icons-svelte/icons/code';
	import IconPackage from '@tabler/icons-svelte/icons/package';
	import IconAlert from '@tabler/icons-svelte/icons/alert-triangle-filled';
	import IconCheck from '@tabler/icons-svelte/icons/check';
</script>

<section class="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
	<div class="max-w-2xl">
		<h1 class="display-title mt-2 text-4xl text-white md:text-5xl">Legal notices</h1>
		<p class="mt-3 text-sm leading-relaxed text-zinc-400 md:text-base">
			The short version: the engine is free software, the assets are shared under a Creative Commons
			license, and OpenWars is an independent project.
		</p>
	</div>

	<div class="mt-10 grid gap-4 md:grid-cols-2">
		<div class="rounded-sm border border-line bg-panel/70 p-6 md:p-8">
			<div class="flex items-center gap-3">
				<span
					class="flex h-9 w-9 items-center justify-center rounded-sm border border-brand/40 bg-brand/10 text-brand-bright"
				>
					<IconCode class="h-5 w-5" />
				</span>
				<h2 class=" text-2xl font-medium uppercase tracking-wide text-white">Engine</h2>
			</div>
			<ul class="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400">
				<li class="flex gap-3">
					<IconCheck class="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" />
					<span>Our engine's source code is fully available for the public on our GitHub.</span>
				</li>
				<li class="flex gap-3">
					<IconCheck class="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" />
					<span>
						The engine is licensed with the GNU Affero General Public License, which makes it fall
						under the Free Software Foundation's definition of
						<strong class="font-semibold text-zinc-200">free/libre software</strong> and is
						<strong class="font-semibold text-zinc-200">OSI approved</strong>.
					</span>
				</li>
			</ul>
		</div>

		<div class="rounded-sm border border-line bg-panel/70 p-6 md:p-8">
			<div class="flex items-center gap-3">
				<span
					class="flex h-9 w-9 items-center justify-center rounded-sm border border-brand/40 bg-brand/10 text-brand-bright"
				>
					<IconPackage class="h-5 w-5" />
				</span>
				<h2 class=" text-2xl font-medium uppercase tracking-wide text-white">Assets</h2>
			</div>
			<ul class="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400">
				<li class="flex gap-3">
					<IconCheck class="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" />
					<span>Assets used are available on our GitHub.</span>
				</li>
				<li class="flex gap-3">
					<IconCheck class="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" />
					<span>Unmodified assets or intellectual properties do not fall under our license.</span>
				</li>
			</ul>
		</div>
	</div>

	<div
		class="mt-8 flex flex-col gap-4 rounded-sm border border-amber-400/25 bg-amber-400/5 p-6 md:flex-row md:items-start"
	>
		<span
			class="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-amber-400/30 bg-amber-400/10 text-amber-400"
		>
			<IconAlert class="h-5 w-5" />
		</span>
		<div class="space-y-2 text-sm text-zinc-400">
			<p>
				<strong class="font-semibold text-amber-100"
					>OpenWars has not been endorsed or affiliated in any way by Nintendo or Intelligent
					Systems.</strong
				>
			</p>
			<p>
				<strong class="font-semibold text-amber-100"
					>Advance Wars is &copy; 1990-2001 Nintendo and &copy; 2001 Intelligent Systems.</strong
				>
			</p>
		</div>
	</div>
</section>
