import Footer from './Footer.astro';
import { people } from '../data/people';

export default {
  title: 'Sections/Footer',
  component: Footer,
};

export const Block = { name: 'Footer', args: { person: people.igor } };
