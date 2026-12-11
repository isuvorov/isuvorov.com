// Шрифты и глобальные стили — как в src/layouts/Layout.astro
import '@fontsource-variable/antonio';
import '@fontsource-variable/archivo';
import '@fontsource/homemade-apple';
import '@fontsource/fira-sans-extra-condensed/cyrillic-500.css';
import '@fontsource/fira-sans-extra-condensed/cyrillic-700.css';
import '@fontsource/fira-sans-extra-condensed/greek-500.css';
import '@fontsource/fira-sans-extra-condensed/greek-700.css';
import '@fontsource-variable/inter';
import '../src/styles/global.css';
import './preview.css';

// Ширины — брейкпоинты сайта (global.css): ≥1200 десктоп, 810–1199 планшет, <810 телефон
const viewports = {
  desktop: { name: 'Desktop 1440', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
  tablet: { name: 'Tablet 810', styles: { width: '810px', height: '1080px' }, type: 'tablet' },
  phone: { name: 'Phone 390', styles: { width: '390px', height: '844px' }, type: 'mobile' },
};

export default {
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disable: true },
    viewport: { options: viewports },
    // Pages и Sections — только то, что сейчас на сайте; всё прошлое — в Legacy
    options: {
      storySort: {
        order: [
          'Pages',
          'Sections', ['Nav', 'Hero', 'Intro', 'Position', 'Contacts', 'Contacts Cards', 'Footer'],
          'Legacy', ['Full site', ['Pages', 'Sections'], 'First build', ['Pages', 'Sections'], 'Contacts'],
        ],
      },
    },
  },
};
