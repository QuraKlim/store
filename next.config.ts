import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	images: {
		domains: ['109.207.175.68'],
	},
	env: {
		NEXT_PUBLIC_API_URL: 'http://109.207.175.68:3001',
	},
};

export default nextConfig;
