import { IProductListResponse } from '@/app/app.interface';

export const getProducts = async (limit = 30, page = 1) => {
	const res = await fetch(
		`${process.env.NEXT_PUBLIC_API_URL}/api/products?limit=${limit}&skip=${page * limit}`,
	);
	const productList: IProductListResponse = await res.json();
	return productList;
};
