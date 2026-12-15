import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const slugs = params.slug.split('/');

	try {
		const { default: post, metadata } = await import(
			`../../../../posts/${slugs[0]}/${slugs[1]}.md`
		);

		if (!post) error(404, 'Post not found');

		return {
			metadata: {
				...metadata,
				readingTime: Math.max(1, Math.ceil(`${post}\n`.split(' ').length / 200))
			},
			post
		};
	} catch (e) {
		if (e && typeof e === 'object' && 'status' in e) throw e;
		error(404, 'Post not found');
	}
};
