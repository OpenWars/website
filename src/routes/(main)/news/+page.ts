import type { PageLoad } from './$types';

interface PostMeta {
	date: string;
	title: string;
	description: string;
	author: string;
	link: string;
}

export const load: PageLoad = async () => {
	const mdMod = import.meta.glob('../../../posts/**/*.md');

	const posts: Record<string, PostMeta[]> = {};

	await Promise.all(
		Object.entries(mdMod).map(async ([path, load]) => {
			const year = path.split('/').at(-2) as string;
			const { metadata } = (await load()) as { metadata: Omit<PostMeta, 'link'> };

			const { date, title, description, author } = metadata;

			if (!posts[year]) posts[year] = [];

			posts[year].push({
				date,
				title,
				description,
				author,
				link: '/news/' + year + '/' + (path.split('/').at(-1) as string).split('.')[0]
			});
		})
	);

	return { posts };
};
