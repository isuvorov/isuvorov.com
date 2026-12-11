// Storybook для Astro-компонентов: npm run dev:storybook → http://localhost:6006.
// Одна story на блок, её имя = последний сегмент title, поэтому блок в дереве — один пункт.
// Языки и ширины отдельными stories не делаем: ширина — кнопкой Viewport (preview.js)
export default {
  stories: ['../src/**/*.stories.@(js|ts)'],
  framework: {
    name: '@storybook-astro/framework',
    options: {},
  },
  core: { disableTelemetry: true },
};
