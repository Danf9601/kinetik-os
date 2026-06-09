import { Button } from './Button.jsx';

export default {
  title: 'Kinetik OS/Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'tertiary'] },
    disabled: { control: 'boolean' },
  },
};

export const Primary = {
  args: {
    variant: 'primary',
    label: 'Execute Command',
  },
};

export const Secondary = {
  args: {
    variant: 'secondary',
    label: 'Cancel',
  },
};

export const TechText = {
  args: {
    variant: 'tertiary',
    label: './run_build.sh',
  },
};