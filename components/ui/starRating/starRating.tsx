import Image from 'next/image';

import emptyStar from '@/public/empty-star.png';
import filledStar from '@/public/filled-star.png';

import { StarRatingProps } from './starRating.interface';

const starSize = 15;

export const StarRating = ({ rating }: StarRatingProps) => {
	return (
		<div className="flex gap-0.5">
			{rating > 0 &&
				new Array(rating)
					.fill('')
					.map((_, index) => (
						<Image
							width={starSize}
							height={starSize}
							key={index}
							src={filledStar}
							alt="filled_star"
						/>
					))}
			{new Array(5 - rating).fill('').map((_, index) => (
				<Image
					width={starSize}
					height={starSize}
					key={index}
					src={emptyStar}
					alt="filled_star"
				/>
			))}
		</div>
	);
};
