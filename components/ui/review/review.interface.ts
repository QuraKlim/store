import { IReview } from '@/utils/types/product.interface';

export interface ReviewsProps {
	reviews: IReview[];
	isGrid?: boolean;
}

export interface ReviewProps {
	review: IReview;
}
