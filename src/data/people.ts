export const people = {
  igor: {
    name: 'Igor Suvorov',
    initials: 'IS',
    base: '',
    tagline: 'Programmer & Entrepreneur',
  },
};

export type Person = (typeof people)[keyof typeof people];
