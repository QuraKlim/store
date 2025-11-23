import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from './button';

const meta = {
	title: 'snadcn/Button',
	component: Button,
	parameters: {
		layout: 'centered',
	},
	args: {
		children: 'Click me',
	},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {},
};

export const Disabled: Story = {
	args: { disabled: true },
};

export const IconSize: Story = {
	args: { size: 'icon', children: 'Me' },
};

export const IconLgSize: Story = {
	args: { size: 'icon-lg', children: 'Me' },
};

export const IconSmSize: Story = {
	args: { size: 'icon-sm', children: 'Me' },
};

export const LgSize: Story = {
	args: { size: 'lg', children: 'Me' },
};

export const SmSize: Story = {
	args: { size: 'sm', children: 'Me' },
};

export const DestructiveVariant: Story = {
	args: { variant: 'destructive' },
};

export const GhostVariant: Story = {
	args: { variant: 'ghost' },
};

export const LinkVariant: Story = {
	args: { variant: 'link' },
};

export const OutlineVariant: Story = {
	args: { variant: 'outline' },
};

export const SecondaryVariant: Story = {
	args: { variant: 'secondary' },
};
