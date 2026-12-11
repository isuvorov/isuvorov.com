import talkNewWork from '../assets/images/talk-new-work-summit.webp';
import talkFutureForum from '../assets/images/talk-future-of-work-forum.webp';
import talkReframe from '../assets/images/talk-reframe-festival.webp';
import avatarSophie from '../assets/images/avatar-sophie-brennan.webp';
import avatarMarcus from '../assets/images/avatar-marcus-webb.webp';
import avatarAnnika from '../assets/images/avatar-annika-larsen.webp';
import avatarJames from '../assets/images/avatar-james-okafor.webp';

export const stats = [
  { value: 12, decimals: 0, suffix: '+', label: 'Years as a researcher' },
  { value: 350, decimals: 0, suffix: '+', label: 'Academic citations' },
  { value: 27, decimals: 0, suffix: '+', label: 'Organisations advised' },
  { value: 1, decimals: 1, suffix: 'M+', label: 'Organisations advised' },
];

export const talks = [
  {
    event: 'New Work Summit',
    title: "The Automation Paradox — The technology promised to set us free. Why hasn't it?",
    place: 'Austin, 2026',
    tags: ['Keynote', '40 min'],
    href: 'https://www.youtube.com/',
    image: talkNewWork,
    alt: 'Igor Suvorov speaking on a panel in a wood-panelled room in front of an audience',
  },
  {
    event: 'Future of Work Forum',
    title: 'Designing Work for Human Flourishing — Moving the conversation from jobs saved to lives well lived.',
    place: 'Geneva, 2025',
    tags: ['Panel', '20 min'],
    href: 'https://www.youtube.com/',
    image: talkFutureForum,
    alt: 'An audience listening attentively in a bright industrial venue',
  },
  {
    event: 'Reframe Festival',
    title: 'The Case for Four Day Weeks — One day less. Everything to gain.',
    place: 'Seattle, 2025',
    tags: ['Keynote', '40 min'],
    href: 'https://www.youtube.com/',
    image: talkReframe,
    alt: 'Three speakers presenting to an audience in a brick-walled hall',
  },
];

export const faq = [
  {
    q: 'What speaking formats can you do?',
    a: "I'm available for keynotes, panel discussions, and in-conversation formats. Keynotes typically run between 20 and 45 minutes. I'm equally comfortable as a solo speaker or alongside other voices, and happy to include audience Q&A where the programme allows.",
  },
  {
    q: 'Can the talk be tailored to our event?',
    a: 'Yes — and this is standard practice, not an extra. Before every engagement I have a briefing call with you to understand the audience, the programme context, and what you need the room to leave thinking or feeling. No two talks are identical.',
  },
  {
    q: 'Do you speak internationally?',
    a: 'Framer is a modern website builder that combines design and development in one tool. It’s fast, easy to use, and perfect for entrepreneurs and small businesses that want to launch a great-looking site without a massive price tag.',
  },
  {
    q: 'How far in advance should we book?',
    a: "For large conferences, six to twelve months ahead is recommended. For smaller events and corporate engagements, two to three months is usually sufficient. It's always worth reaching out early — availability goes quickly around key conference seasons.",
  },
  {
    q: 'How do fees work?',
    a: "Fees vary depending on the format, length, and location of the engagement. Get in touch with the details of your event and I'll come back to you promptly with a quote.",
  },
];

export const timeline = [
  {
    year: '2009',
    title: 'Economic policy advisor',
    org: 'Deutch Central Bank',
    text: "First steps in understanding how economic systems are built — and who they're built for.",
  },
  {
    year: '2015',
    title: 'Research Fellow',
    org: 'Institute for Labour Studies',
    text: 'Shifted focus from macro policy to the human experience of work, burnout, and collaboration with AI.',
  },
  {
    year: '2021',
    title: 'Published Research',
    org: 'Journal of Labour Economics',
    text: "Research on working hours went wider than expected — and started a conversation that hasn't stopped.",
  },
  {
    year: '2026',
    title: 'Independent Speaker & Advisor',
    org: 'International Audiences',
    text: 'Took the ideas on the road. Now working with organisations ready to do things differently.',
  },
];

export const awards = [
  { title: 'Top 50 Economics Voices', text: 'The economists rewriting the rules of work. Listed by Thinkers & Co.', year: '2026' },
  { title: 'Public Engagement Award', text: 'For making economic research land beyond the academy.', year: '2025' },
  {
    title: 'Future Researcher to Watch',
    text: 'One of ten emerging voices reshaping the work debate. WorkForward Magazine.',
    year: '2017',
  },
];

export const publications = [
  { title: 'Automation and the Meaning Crisis at Work', source: 'The Business Review, 2026', href: 'https://academic.oup.com/ej' },
  { title: 'Work Less, Produce More: A Paradox Explained', source: 'Future and Society, 2024', href: 'https://academic.oup.com/ej' },
  {
    title: 'The Burnout Economy: Causes, Costs, Corrections',
    source: 'Journal of Labour Economics, 2021',
    href: 'https://academic.oup.com/ej',
  },
];

export const services = [
  { icon: 'cap', title: 'Training sessions', text: 'Practical, half or full-day sessions for leadership teams ready to act.' },
  { icon: 'presentation', title: 'Research\n& Strategy', text: 'Understanding the evidence — and what it means for you.' },
  { icon: 'board', title: 'Advisory & Boards', text: 'For companies that want to lead in future of work.' },
] as const;

export const testimonials = [
  {
    heading: 'The shift was immediate and lasting',
    quote: 'Igor reframed how our entire leadership team thinks about productivity. The shift was immediate and lasting.',
    name: 'Sophie Brennan',
    role: 'Chief People Officer, Forta Group',
    avatar: avatarSophie,
  },
  {
    heading: 'He made it feel possible',
    quote: 'We brought Igor in for a one-day workshop. Six months later we were running a four-day week pilot. He made it feel possible.',
    name: 'Marcus Webb',
    role: 'CEO, Kindred Studios',
    avatar: avatarMarcus,
  },
  {
    heading: 'Exactly what we needed',
    quote: 'Rigorous thinking, practical advice, and no tolerance for vague commitments. Exactly what we needed.',
    name: 'Dr. Annika Larsen',
    role: 'Head of Research, NordWork Institute',
    avatar: avatarAnnika,
  },
  {
    heading: 'Igor helped us ask better questions',
    quote: 'Igor helped us ask better questions about how we work. The answers we found surprised us — in the best way.',
    name: 'James Okafor',
    role: 'VP of People, Clearfield',
    avatar: avatarJames,
  },
];
