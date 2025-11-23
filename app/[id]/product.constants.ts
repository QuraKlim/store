import { IBreadcrumbItem } from '@/shared';

import { appBreadcrumbs } from '../app.constants';

export const productBreadcrumbs = ({ title, link }: IBreadcrumbItem) => [
	...appBreadcrumbs,
	{
		title,
		link,
	},
];
