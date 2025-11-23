export interface IBreadcrumbItem {
	title: string;
	link?: string;
}

export type IBreadcrumbList = IBreadcrumbItem[];

export interface IBreadcrumbProps {
	breadcrumbs: IBreadcrumbList;
	classNames?: {
		wrap?: string;
	};
}
