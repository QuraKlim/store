import { IProductItem } from '@/utils';

export interface ICardProps
	extends Pick<IProductItem, 'title' | 'images' | 'price' | 'rating'> {
	imageSize?: number;
}
