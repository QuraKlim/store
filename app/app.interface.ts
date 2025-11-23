import { IProductItem, IResponse } from '@/utils';

export interface IProductListResponse extends IResponse {
	products: IProductItem[];
}
