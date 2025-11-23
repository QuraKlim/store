'use client';

import { Fragment } from 'react';
import clsx from 'clsx';

import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

import { IBreadcrumbProps } from './breadcrumbs.interface';

export const Breadcrumbs = ({ breadcrumbs, classNames }: IBreadcrumbProps) => {
	return (
		<div
			className={clsx('container mx-auto px-10 py-10', classNames?.wrap)}
		>
			<Breadcrumb>
				<BreadcrumbList>
					{breadcrumbs.map((breadcrumb, index) => (
						<Fragment key={index}>
							{index !== 0 && <BreadcrumbSeparator />}
							<BreadcrumbItem className="text-2xl">
								{breadcrumb.link &&
								index !== breadcrumbs.length - 1 ? (
									<BreadcrumbLink href={breadcrumb.link}>
										{breadcrumb.title}
									</BreadcrumbLink>
								) : (
									<BreadcrumbPage>
										{breadcrumb.title}
									</BreadcrumbPage>
								)}
							</BreadcrumbItem>
						</Fragment>
					))}
				</BreadcrumbList>
			</Breadcrumb>
		</div>
	);
};
