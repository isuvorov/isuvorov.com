// Первая сборка сайта — только для Storybook (Legacy/First build)
export const people = {
  igor: {
    name: 'Igor Suvorov',
    initials: 'IS',
    base: '',
    blog: true,
    tagline: 'Programmer & Entrepreneur',
    description:
      'Labour economist and speaker based in Amsterdam, spreading the message on how to navigate the future of work in a world with AI.',
  },
};

export type Person = (typeof people)[keyof typeof people];
