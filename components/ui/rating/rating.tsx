import clsx from 'clsx';

import { RatingProps } from './rating.interface';

export const Rating = ({ rating, required }: RatingProps) => {
	if (required && (!rating || rating < 0 || rating > 5)) {
		return (
			<div className="bg-gray-500 block px-2 py-1 rounded-2xl gap-3 font-semibold">
				-
			</div>
		);
	}
	return (
		<div
			className={clsx(
				'block px-2 py-1.5 rounded-2xl gap-3 font-semibold',
				{
					'bg-red-600': rating <= 3,
					'bg-orange-400': 3 < rating && rating <= 4,
					'bg-green-500': rating > 4,
				},
			)}
		>
			{rating}
		</div>
	);
};
