import { FigmaComponent } from './FigmaComponent.jsx';

export default {
  title: 'Kinetik OS/FigmaComponent',
  component: FigmaComponent,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    variant: {
      control: { type: 'select' },
      options: ['default', 'highlighted'],
    },
  },
  parameters: {
    backgrounds: {
      default: 'kinetik-bg',
      values: [{ name: 'kinetik-bg', value: '#09090B' }],
    },
  },
};

export const Default = {
  args: {
    title: 'Componente por defecto',
    description: 'Este es el estado base del componente sin ninguna variante especial aplicada.',
    variant: 'default',
  },
};

export const Highlighted = {
  args: {
    title: 'Componente destacado',
    description: 'Este estado activa el brillo de marca y la etiqueta de acento verde de Kinetik OS.',
    variant: 'highlighted',
  },
};