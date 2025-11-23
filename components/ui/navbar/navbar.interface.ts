export interface INavbarItem {
	name: string;
	href: string;
	current: boolean;
}

export interface INavbarItemProps {
	navItem: INavbarItem;
	[key: string]: unknown;
}
