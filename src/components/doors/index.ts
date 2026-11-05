// Варианты блока «две двери». Все живут в лаборатории /lab, на главной — один (Home.astro)
import DoorsList from './DoorsList.astro';
import DoorsCards from './DoorsCards.astro';
import DoorsRows from './DoorsRows.astro';
import DoorsChat from './DoorsChat.astro';
import DoorsCard from './DoorsCard.astro';
import DoorsPanel from './DoorsPanel.astro';

export const doorVariants = [
  { id: 'panel', name: 'Panel — CTA-панель Vosello с портретом', note: 'выбран 05.11.2026, стоит на главной', component: DoorsPanel },
  { id: 'card', name: 'Card — светлая карточка Vosello с портретом', note: '', component: DoorsCard },
  { id: 'rows', name: 'Rows — строки во всю ширину, крупный контакт', note: '', component: DoorsRows },
  { id: 'chat', name: 'Chat — пример сообщения в Telegram', note: 'примеры выдуманы', component: DoorsChat },
  { id: 'cards', name: 'Cards — две карточки, тёмная и светлая', note: 'отклонён 05.11.2026', component: DoorsCards },
  { id: 'list', name: 'List — список строк', note: 'первая версия, отклонена 05.11.2026', component: DoorsList },
];

export { DoorsPanel };
