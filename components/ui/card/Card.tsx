import Image from 'next/image';

import { HoverSplit } from '@/shared';
import { Rating } from '@/components/ui/rating/rating';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../card';
import { ICardProps } from './card.interface';

export default function CardItem({
	title,
	price,
	rating,
	images,
	imageSize = 350,
}: ICardProps) {
	return (
		<Card className="w-full h-full max-w-sm transition-transform hover:shadow-2xl hover:scale-105 flex flex-col justify-between">
			<CardHeader className="flex justify-between">
				<CardTitle className="text-2xl">{title}</CardTitle>
				<Rating rating={rating} required={false} />
			</CardHeader>
			<CardContent>
				{images.length ? (
					<HoverSplit
						images={images}
						height={imageSize}
						width={imageSize}
					/>
				) : (
					<Image
						alt="no_images"
						src="/public/no-image.png"
						height={imageSize}
						width={imageSize}
					/>
				)}
			</CardContent>
			<CardFooter className="text-3xl inline-block text-center">
				{price > 0 ? `$${price}` : 'Товар недоступен для заказа'}
			</CardFooter>
		</Card>
	);
}
