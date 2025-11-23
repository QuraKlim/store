import { IProductItem } from '@/utils';

export const getProductItem = async (id: number) => {
	const res = await fetch(
		`${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`,
	);
	const product: IProductItem = await res.json();
	return product;
};
