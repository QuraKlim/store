import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import CardItem from './Card';

const meta = {
	title: 'UI/Card',
	component: CardItem,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	args: {
		title: 'Test Product',
		price: 555,
		rating: 4.23,
		imageSize: 400,
		images: [
			'https://posrednik-v-kitae.ru/wp-content/uploads/2017/08/%D0%BF%D1%80%D0%BE%D0%B2%D0%B5%D1%80%D0%BA%D0%B01-768x768.jpg',
			'https://afbf.ru/wp-content/uploads/2022/08/clickandcollect-768x768.png',
		],
	},
	decorators: (Story) => (
		<div className="h-165">
			<Story />
		</div>
	),
} satisfies Meta<typeof CardItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Common: Story = {
	args: {},
};

export const NoPrice: Story = {
	args: {
		price: 0,
	},
};

export const NoImages: Story = {
	args: {
		images: [],
	},
};
