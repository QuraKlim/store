import Link from 'next/link';

import { HoverSplit } from '@/shared';
import { ReviewList } from '@/components/ui';

import { ProductProps } from './product.interface';
import { Rating } from '../rating';

export const ProductItem = ({ product }: ProductProps) => {
	return (
		<>
			<div className="flex flex-col gap-20">
				<div className="flex justify-left gap-25">
					<HoverSplit
						images={product.images}
						height={500}
						width={500}
					/>
					<div>
						<div className="text-2xl pb-4">{product.title}</div>
						<Link
							href={'#reviews'}
							className="pb-3 flex items-center"
						>
							<div className="mr-1">Отзывов:</div>
							<span className="mr-4">
								{product.reviews?.length}
							</span>
							<Rating rating={product.rating} />
						</Link>
						<div>
							<div className="text-xl mb-2">О товаре</div>
							<ul className="pl-2 leading-8">
								<li>
									Бренд:{' '}
									<span className="text-xl">
										{product.brand}
									</span>
								</li>
								<li>Категория: {product.category}</li>
								<li>Вес: {product.weight} кг.</li>
								<li className="mb-2">
									Гарантия: {product.warrantyInformation}
								</li>
								<div>
									<li className="text-xl mb-2">Габариты:</li>
									<div className="pl-2">
										<li>
											Ширина: {product.dimensions?.width}
										</li>
										<li>
											Высота: {product.dimensions?.height}
										</li>
										<li>
											Глубина: {product.dimensions?.depth}
										</li>
									</div>
								</div>
							</ul>
						</div>
					</div>
					<div>
						<div className="mb-7">
							Осталось: {product.stock} шт.
						</div>
						<div className="text-4xl">Цена: ${product.price}</div>
					</div>
				</div>
				<div className="mt-10">
					<div className="text-3xl mb-4">Описание:</div>
					<p>{product.description}</p>
				</div>
				<ReviewList reviews={product.reviews} isGrid={true} />
			</div>
		</>
	);
};
