export const site = {
  title: 'The Methodology Journal',
  description: 'The Methodology Journal explores the history, theoretical foundations and practical applications of language teaching approaches and perspectives, connecting established methodology with contemporary developments in language education.',
  edition: '01',
  volume: '01',
  year: new Date().getUTCFullYear(),
  author: 'Ilya Shulepov',
  email: 'theilyashulepov@gmail.com',
};

export const navigation = [
  { href: '', label: 'Home' },
  { href: '#publications', label: 'Latest' },
  { href: 'approaches/', label: 'Archive' },
  { href: 'comparisons/', label: 'Comparisons' },
  { href: 'about/', label: 'About' },
];

export const categoryIds = [
  'teaching-methods', 'classroom-practice', 'communicative-approaches', 'learning-perspectives', 'language-and-cognition', 'contemporary'
] as const;

export const categories = [
  { id: categoryIds[0], title: 'Teaching Methods', description: 'How translation, demonstration and spoken practice have shaped language teaching.' },
  { id: categoryIds[1], title: 'Classroom Practice', description: 'The choices behind a lesson, from giving instructions to letting learners take the lead.' },
  { id: categoryIds[2], title: 'Communicative Approaches', description: 'How learners use language to reach decisions, solve problems and create something together.' },
  { id: categoryIds[3], title: 'Learning Perspectives', description: 'How expressions and patterns emerge from the language learners encounter.' },
  { id: categoryIds[4], title: 'Language and Cognition', description: 'What attention, memory and conscious reasoning bring to language learning.' },
  { id: categoryIds[5], title: 'Contemporary ELT', description: 'The principles behind communicative-cognitive teaching and the role of digital tools in lesson design.' },
];

export const numberLabel = (number: number) => String(number).padStart(2, '0');

export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}

export const articleUrl = (slug: string) => url(`approaches/${slug}/`);
export const categoryUrl = (id: string) => url(`approaches/#${id}`);
