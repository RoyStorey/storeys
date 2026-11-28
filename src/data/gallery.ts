import type { ImageMetadata } from 'astro';

const gallery = import.meta.glob<{ default: ImageMetadata }>('../assets/gallery/*.{jpg,png}', { eager: true });
const showroom = import.meta.glob<{ default: ImageMetadata }>('../assets/showroom/*.jpg', { eager: true });

export type Category = 'fireplaces' | 'stoves' | 'chimneys' | 'showroom';

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'fireplaces', label: 'Fireplaces' },
  { id: 'stoves', label: 'Stoves & inserts' },
  { id: 'chimneys', label: 'Chimneys & exterior' },
  { id: 'showroom', label: 'Showroom' },
];

const meta: Record<string, [Category, string]> = {
  '01': ['chimneys', 'Storey boom truck at a lakeside home chimney job'],
  '02': ['fireplaces', 'Gas insert with a classic wood mantel and granite surround'],
  '03': ['chimneys', 'Storey Fireplace boom truck reaching a chimney'],
  '04': ['fireplaces', 'Fieldstone fireplace built for American Legion Post 557'],
  '05': ['fireplaces', 'White stacked-stone gas fireplace beneath a mounted TV'],
  '06': ['stoves', 'Pellet stove on a black hearth pad'],
  '07': ['stoves', 'Pellet stove installed in a cottage-style room'],
  '08': ['fireplaces', 'Gray stacked-stone fireplace wall with insert'],
  '09': ['fireplaces', 'River rock gas fireplace with a log mantel'],
  '10': ['fireplaces', 'Light stacked-stone fireplace with insert and hearth'],
  '11': ['fireplaces', 'Close-up of a roaring fire on a log set'],
  '12': ['fireplaces', 'Painted brick fireplace with a new insert'],
  '13': ['fireplaces', 'Floor-to-ceiling brick fireplace in a vaulted room'],
  '14': ['chimneys', 'Rebuilt brick chimney with a new crown and cap'],
  '15': ['stoves', 'Stone corner hearth with a wood stove'],
  '16': ['chimneys', 'Stone chimney with a new crown and stainless cap'],
  '17': ['stoves', 'Wood stove in a log cabin'],
  '18': ['chimneys', 'A big pile of split firewood'],
  '19': ['fireplaces', 'Stacked-stone fireplace with a rustic wood mantel'],
  '20': ['stoves', 'Wood stove on a stone hearth in a rustic room'],
  '21': ['fireplaces', 'Tall white stacked-stone fireplace with insert'],
  '22': ['stoves', 'Wood stove in a corner with cedar paneling'],
  '23': ['chimneys', 'Lakeside stone fire pit'],
  '24': ['stoves', 'Black wood stove with stovepipe'],
  '25': ['stoves', 'Wood-fired cookstove installation'],
  '26': ['stoves', 'Wood stove against a stacked-stone wall'],
  '27': ['fireplaces', 'Brick fireplace with a new insert'],
  '28': ['fireplaces', 'See-through gas fireplace in a restaurant'],
  '29': ['fireplaces', 'Traditional fireplace with log grate'],
  '30': ['fireplaces', 'Stone fireplace with a wood mantel'],
  '31': ['fireplaces', 'Fireplace insert and surround during construction'],
};

export const photos = [
  ...Object.entries(gallery)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, mod]) => {
      const key = path.split('/').pop()!.split('.')[0];
      const [cat, alt] = meta[key] ?? ['fireplaces', 'Storey Fireplace & Chimney project'];
      return { src: mod.default, cat, alt };
    }),
  ...Object.entries(showroom)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, mod]) => ({
      src: mod.default,
      cat: 'showroom' as Category,
      alt: 'Inside the Storey Fireplace & Chimney showroom',
    })),
];
