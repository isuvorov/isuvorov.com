import Footer from '../components/Footer.astro';
import { people } from '../data/people';

// Из Layout полной версии сайта: в меню About / Work with me / Contact
export default {
  title: 'Legacy/Full site/Sections/Layout/Footer',
  component: Footer,
};

export const Block = { name: 'Footer', args: { person: people.igor } };
