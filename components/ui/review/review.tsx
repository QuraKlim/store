import clsx from 'clsx';
import Image from 'next/image';

import user from '@/public/user.png';

import { ReviewProps, ReviewsProps } from './review.interface';
import { Separator } from '../separator';
import { StarRating } from '../starRating/starRating';

const ReviewItem = ({ review }: ReviewProps) => {
	return (
		<div className="border-4 rounded-2xl border-red-500 p-5">
			<div className="flex items-center gap-4 mb-2">
				<div className="rounded-[100%] border p-2 inline-block">
					<Image
						width={15}
						height={15}
						src={user}
						alt="profile_logo"
					/>
				</div>
				<StarRating rating={review.rating} />
				<div>
					{review.reviewerName} ({review.reviewerEmail})
				</div>
			</div>
			<Separator />
			<p className="mt-4">{review.comment}</p>
		</div>
	);
};

export const ReviewList = ({ reviews, isGrid = false }: ReviewsProps) => {
	return (
		<div>
			<div className="text-2xl">Отзывы</div>
			<div
				id="reviews"
				className={clsx('mt-10 grid gap-10', {
					'grid-cols-1': !isGrid,
					'grid-cols-2 max-xl:grid-cols-1': isGrid,
				})}
			>
				{reviews?.map((review, index) => (
					<ReviewItem key={index} review={review} />
				))}
			</div>
		</div>
	);
};
