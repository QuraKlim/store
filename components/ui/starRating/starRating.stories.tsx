import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { StarRating } from './starRating';

const meta = {
	title: 'UI/StarRating',
	component: StarRating,
	parameters: {
		layout: 'centered',
	},
} satisfies Meta<typeof StarRating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const fiveStars: Story = {
	args: { rating: 5 },
};

export const threeStars: Story = {
	args: { rating: 3 },
};

export const zeroStart: Story = {
	args: { rating: 0 },
};
