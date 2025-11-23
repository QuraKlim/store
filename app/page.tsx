import { Breadcrumbs } from '@/shared';
import { ContainerWrapper } from '@/components/ui';
import { getProducts } from '@/lib/api';
import { ProductList } from '@/components/ui';

import { appBreadcrumbs } from './app.constants';

export default async function Home() {
	const productList = await getProducts(8);

	return (
		<div>
			<Breadcrumbs breadcrumbs={appBreadcrumbs} />
			<ContainerWrapper>
				<ProductList initialProductList={productList.products} />
			</ContainerWrapper>
		</div>
	);
}
