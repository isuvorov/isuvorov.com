import Nav from './Nav.astro';
import { people } from '../data/people';

export default {
  title: 'Sections/Nav',
  component: Nav,
};

export const Block = { name: 'Nav', args: { person: people.igor, i18n: true } };
