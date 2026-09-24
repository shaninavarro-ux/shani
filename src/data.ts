import type { Chocolate } from './types';

export const chocolates: Chocolate[] = [
  {
    id: 'white',
    type: 'white',
    name: 'White',
    subtitle: 'Velvet Sweetness.\nPure Indulgence.',
    description:
      'Creamy white chocolate crafted with\nMadagascar vanilla and silky cocoa butter.\n\nSmooth, delicate, and irresistibly luxurious.',
    image: '/images/white.webp',
  },
  {
    id: 'dark',
    type: 'dark',
    name: 'Dark',
    subtitle: 'Bold. Intense.\nUnforgettable.',
    description:
      'Rich cocoa notes unfold into layers\nof depth and sophistication.\n\nCrafted for true chocolate connoisseurs.',
    image: '/images/dark.webp',
  },
  {
    id: 'silk',
    type: 'silk',
    name: 'Silk',
    subtitle: 'Wrapped In Elegance.\nCrafted For Desire.',
    description:
      'A luxurious milk chocolate experience\nwith velvety texture and unforgettable richness.\n\nThe definition of modern indulgence.',
    image: '/images/silk.webp',
  },
  {
    id: 'pista',
    type: 'pista',
    name: 'Pista',
    subtitle: 'A Taste Of Luxury Nature.',
    description:
      'Premium roasted pistachios meet\nsmooth artisan chocolate in perfect harmony.\n\nNutty, creamy, and remarkably refined.',
    image: '/images/pista.webp',
  },
];
