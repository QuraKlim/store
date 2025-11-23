import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import shop from '@/public/shopping-logo-svgrepo-com.svg';

import { INavbarItem, INavbarItemProps } from './navbar.interface';

const navigation: INavbarItem[] = [
	{ name: 'Товары', href: '/', current: true },
	{ name: 'Контакты', href: '/', current: false },
	{ name: 'О компании', href: '/', current: false },
];

export const NavbarItem = ({
	navItem: { name, href, current },
	...rest
}: INavbarItemProps) => {
	return (
		<Button
			className={clsx('text-2xs bg-red-500 hover:bg-red-600', {
				'bg-red-600': current,
			})}
			variant={'ghost'}
		>
			<Link href={href} {...rest}>
				{name}
			</Link>
		</Button>
	);
};

export const Navbar = () => {
	return (
		<nav className="width-100vw bg-linear-180 from-sky-200 to-white">
			<div className="container mx-auto px-10 py-15">
				<div className="flex gap-20 items-center max-md:gap-0 max-md:justify-between ">
					<Link href={'/'} className="box-content">
						<Image src={shop} alt="logo" width={50} height={50} />
					</Link>
					{navigation.map((navItem) => (
						<NavbarItem navItem={navItem} key={navItem.name} />
					))}
				</div>
			</div>
		</nav>
	);
};
