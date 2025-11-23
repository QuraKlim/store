import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Rating } from './rating';

const meta = {
	title: 'UI/Rating',
	component: Rating,
	parameters: {
		layout: 'centered',
	},
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HighRating: Story = {
	args: { rating: 4.8 },
};

export const MediumRating: Story = {
	args: { rating: 3.8 },
};

export const LowRating: Story = {
	args: { rating: 2.7 },
};

export const NoRating: Story = {
	args: { rating: 0, required: true },
};
