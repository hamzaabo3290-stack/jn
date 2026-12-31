export interface SquarePage {
  id: number;
  index: string;
  title: string;
  name: string;
  path: string;
  description: string;
}

export const HOME_QUESTION = 'شنو أسمج؟';

export const SQUARE_PAGES: SquarePage[] = [
  {
    id: 1,
    index: '01',
    title: 'Page 1',
    name: 'زهراء',
    path: '/page/1',
    description: 'صفحة زهراء — جاهزة لإضافة الخيارات والمحتوى.',
  },
  {
    id: 2,
    index: '02',
    title: 'Page 2',
    name: 'ريم',
    path: '/page/2',
    description: 'صفحة ريم — جاهزة لإضافة الخيارات والمحتوى.',
  },
  {
    id: 3,
    index: '03',
    title: 'Page 3',
    name: 'سارة',
    path: '/page/3',
    description: 'صفحة سارة — جاهزة لإضافة الخيارات والمحتوى.',
  },
  {
    id: 4,
    index: '04',
    title: 'Page 4',
    name: 'مريم',
    path: '/page/4',
    description: 'صفحة مريم — جاهزة لإضافة الخيارات والمحتوى.',
  },
  {
    id: 5,
    index: '05',
    title: 'Page 5',
    name: 'فاطمة',
    path: '/page/5',
    description: 'صفحة فاطمة — جاهزة لإضافة الخيارات والمحتوى.',
  },
  {
    id: 6,
    index: '06',
    title: 'Page 6',
    name: 'فرح',
    path: '/page/6',
    description: 'صفحة فرح — جاهزة لإضافة الخيارات والمحتوى.',
  },
  {
    id: 7,
    index: '07',
    title: 'Page 7',
    name: 'دانية',
    path: '/page/7',
    description: 'صفحة دانية — جاهزة لإضافة الخيارات والمحتوى.',
  },
];

export const SQUARE_PAGE_MAP: Record<string, SquarePage> = Object.fromEntries(
  SQUARE_PAGES.map((page) => [page.path, page]),
);
