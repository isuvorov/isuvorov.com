export const people = {
  igor: {
    name: 'Igor Suvorov',
    initials: 'IS',
    base: '',
    tagline: 'Programmer & Entrepreneur',
    description:
      'Igor Suvorov — programmer and entrepreneur in Limassol, Cyprus. Converting businesses into AI agents, and AI agents into businesses.',
  },
};

export type Person = (typeof people)[keyof typeof people];
