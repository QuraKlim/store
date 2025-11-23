import { Metadata } from 'next';

import { Breadcrumbs } from '@/shared';
import { ContainerWrapper, ProductItem } from '@/components/ui';
import { getProductItem } from '@/lib/api';

import { productBreadcrumbs } from './product.constants';
import { ProductProps } from './product.interface';

export async function generateMetadata({
	params,
}: ProductProps): Promise<Metadata> {
	const { id } = await params;
	const product = await getProductItem(id);

	return {
		title: product.title,
		description: product.description,
	};
}

export default async function Product({ params }: ProductProps) {
	const { id } = await params;
	const product = await getProductItem(id);

	return (
		<>
			<Breadcrumbs
				breadcrumbs={productBreadcrumbs({
					title: product.title,
					link: `${id}`,
				})}
			/>
			<ContainerWrapper>
				<ProductItem product={product} />
			</ContainerWrapper>
		</>
	);
}
