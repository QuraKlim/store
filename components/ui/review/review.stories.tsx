import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { ReviewList } from './review';

const meta = {
	title: 'UI/Reviews',
	component: ReviewList,
	parameters: {
		layout: 'centered',
	},
	args: {
		reviews: [
			{
				reviewerName: 'Test name',
				reviewerEmail: 'TestEmail@mail.com',
				rating: 3,
				comment:
					'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur doloremque ad, impedit ipsa repudiandae illo eius nulla, ratione, tempore reiciendis ducimus quo explicabo aperiam suscipit laboriosam vitae accusantium esse veritatis.',
				date: new Date(),
			},
			{
				reviewerName: 'Test name',
				reviewerEmail: 'TestEmail@mail.com',
				rating: 3,
				comment:
					'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur doloremque ad, impedit ipsa repudiandae illo eius nulla, ratione, tempore reiciendis ducimus quo explicabo aperiam suscipit laboriosam vitae accusantium esse veritatis.',
				date: new Date(),
			},
			{
				reviewerName: 'Test name',
				reviewerEmail: 'TestEmail@mail.com',
				rating: 3,
				comment:
					'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur doloremque ad, impedit ipsa repudiandae illo eius nulla, ratione, tempore reiciendis ducimus quo explicabo aperiam suscipit laboriosam vitae accusantium esse veritatis.',
				date: new Date(),
			},
			{
				reviewerName: 'Test name',
				reviewerEmail: 'TestEmail@mail.com',
				rating: 3,
				comment:
					'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur doloremque ad, impedit ipsa repudiandae illo eius nulla, ratione, tempore reiciendis ducimus quo explicabo aperiam suscipit laboriosam vitae accusantium esse veritatis.',
				date: new Date(),
			},
		],
	},
} satisfies Meta<typeof ReviewList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Common: Story = {
	args: {},
};

export const Grid: Story = {
	args: { isGrid: true },
};
