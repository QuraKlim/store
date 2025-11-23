'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { getProducts } from '@/lib/api/getProducts';
import { IProductItem } from '@/utils';
import spinner from '@/public/spinner.svg';

import CardItem from '../card/Card';
import { ProductListProps } from './productList.interface';

const pageSize = 8;

export const ProductList = ({ initialProductList }: ProductListProps) => {
	const [productList, setProductList] =
		useState<IProductItem[]>(initialProductList);
	const [pageNumber, setPageNumber] = useState(2);
	const [hasMore, setHasMore] = useState(true);
	const [loading, setLoading] = useState(false);
	const loadingRef = useRef<HTMLDivElement | null>(null);

	const loadProducts = useCallback(async () => {
		setLoading(true);
		getProducts(pageSize, pageNumber)
			.then((res) => {
				setProductList((productList) => [
					...productList,
					...res.products,
				]);
				if ((pageNumber + 1) * pageSize >= res.total) {
					setHasMore(false);
				}
				setPageNumber((prevNumber) => ++prevNumber);
			})
			.finally(() => {
				setLoading(false);
			});
	}, [pageNumber]);

	useEffect(() => {
		if (!loadingRef.current || !hasMore) return;

		const intersectionObserver = new IntersectionObserver((entries) => {
			if (entries[0].isIntersecting && !loading) {
				loadProducts();
			}
		});

		if (loadingRef.current) {
			intersectionObserver.observe(loadingRef.current);
		}

		return () => intersectionObserver.disconnect();
	}, [hasMore, loadingRef, loadProducts, pageNumber, loading]);

	return (
		<>
			<div className="grid grid-cols-[repeat(auto-fill,320px)] gap-8 justify-around">
				{productList.map((product) => (
					<Link href={`${product.id}`} key={product.id}>
						<CardItem {...product} key={product.id} />
					</Link>
				))}
			</div>
			{hasMore && <div ref={loadingRef}></div>}
			{loading && (
				<Image
					className="m-auto mt-10"
					src={spinner}
					alt="spinner"
					width={50}
					height={50}
				/>
			)}
		</>
	);
};
