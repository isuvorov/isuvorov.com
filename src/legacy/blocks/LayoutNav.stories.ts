import Nav from '../components/Nav.astro';
import { people } from '../data/people';

// Из Layout полной версии сайта: в меню About / Work with me / Contact
export default {
  title: 'Legacy/Full site/Sections/Layout/Nav',
  component: Nav,
};

export const Block = { name: 'Nav', args: { person: people.igor, i18n: true } };
