export const getImageUrl = (url: string): string => {
	return (
		process.env.NEXT_PUBLIC_API_URL +
		'/images?imagepath=' +
		encodeURIComponent(url)
	);
};
