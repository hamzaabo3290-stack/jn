export interface MaryamChoice {
  id: number;
  path: string;
  label: string;
  color: string;
  ringClass: string;
  textClass: string;
}

export const MARYAM_CHOICES: MaryamChoice[] = [
  {
    id: 1,
    path: '/page/4/choice/1',
    label: 'جويتي',
    color: '#00C0FF',
    ringClass: 'border-[#00C0FF]',
    textClass: 'text-[#00C0FF]',
  },
  {
    id: 2,
    path: '/page/4/choice/2',
    label: 'اخضر',
    color: '#00FF0E',
    ringClass: 'border-[#00FF0E]',
    textClass: 'text-[#00FF0E]',
  },
  {
    id: 3,
    path: '/page/4/choice/3',
    label: 'فيروزي',
    color: '#00FFCD',
    ringClass: 'border-[#00FFCD]',
    textClass: 'text-[#00FFCD]',
  },
  {
    id: 4,
    path: '/page/4/choice/4',
    label: 'نيلي',
    color: '#1E00FF',
    ringClass: 'border-[#1E00FF]',
    textClass: 'text-[#1E00FF]',
  },
  {
    id: 5,
    path: '/page/4/choice/5',
    label: 'وردي',
    color: '#9C00FF',
    ringClass: 'border-[#9C00FF]',
    textClass: 'text-[#9C00FF]',
  },
  {
    id: 6,
    path: '/page/4/choice/6',
    label: 'اصفر',
    color: '#F5FF00',
    ringClass: 'border-[#F5FF00]',
    textClass: 'text-[#F5FF00]',
  },
  {
    id: 7,
    path: '/page/4/choice/7',
    label: 'احمر',
    color: '#FF0003',
    ringClass: 'border-[#FF0003]',
    textClass: 'text-[#FF0003]',
  },
  {
    id: 8,
    path: '/page/4/choice/8',
    label: 'برتقالي',
    color: '#FF7400',
    ringClass: 'border-[#FF7400]',
    textClass: 'text-[#FF7400]',
  },
];

export const MARYAM_CHOICE_MAP: Record<string, MaryamChoice> = Object.fromEntries(
  MARYAM_CHOICES.map((choice) => [choice.path, choice]),
);
