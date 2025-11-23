'use client';

import { useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';

import { getImageUrl } from '@/lib/api';

import { IHoverInterfaceProps } from './hoverSplit.interface';

export const HoverSplit = ({ images, height, width }: IHoverInterfaceProps) => {
	const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

	return (
		<div className="relative flex flex-col justify-between">
			<div className="absolute left-0 right-0 top-0 bottom-0 z-0 flex justify-between">
				{images.map((image, index) => (
					<div
						className="grow"
						key={image}
						onMouseEnter={() => setCurrentImageIndex(index)}
					></div>
				))}
			</div>
			<Image
				width={width}
				height={height}
				src={getImageUrl(images[currentImageIndex])}
				alt="product_image"
			/>
			{images.length > 1 && (
				<div className="flex justify-center gap-4 mt-2 relative z-3">
					{images.map((_, index) => (
						<div
							className={clsx('rounded-2xl w-2 h-2 bg-blue-200', {
								'bg-red-600': index === currentImageIndex,
							})}
							key={index}
							onMouseEnter={() => setCurrentImageIndex(index)}
						></div>
					))}
				</div>
			)}
		</div>
	);
};
