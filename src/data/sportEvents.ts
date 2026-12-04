export interface EventItem {
    id: string;
    title: string;
    description: string;
    date: string;
    logo: string;
    category: string;
    location: string;
    image: string;
    linkText: string;
    linkUrl: string;
    platformLogo: string;
}

import redbullLogo from '../assets/sportEventLogos/redbull.svg';
import dakarLogo from '../assets/sportEventLogos/dakar.svg';

export const sportEvents: EventItem[] = [
    {
    id: '1',
    title: 'Redbull Rampage 2026',
    description: 'Najbardziej prestiżowe i ekstremalne zawody freeride’owe na rowerach górskich w Utah.',
    date: '8-10 paź. 2026',
    location: 'Virgin, Utah, USA',
    logo: 'https://www.pngplay.com/wp-content/uploads/15/Red-Bull-Logo-PNG-Clipart-Background.png',
    category: 'Rower',
    image: 'https://img.redbull.com/images/c_crop,x_0,y_0,h_864,w_1920/c_fill,w_1950,h_878/q_auto,f_webp/redbullcom/2026/7/21/zm0y7cefjo4gfzvbzbec/red-bull-rampage',
    linkText: 'Zobacz na Redbull.tv',
    linkUrl: 'https://www.redbull.com',
    platformLogo: redbullLogo,
  },
  {
    id: '2',
    title: 'Rajd Dakar 2027',
    description: 'Legendarny rajd terenowy gromadzący najlepszych kierowców motocykli, quadów i samochodów.',
    date: 'Styczeń 2027',
    logo: 'https://cdn.freebiesupply.com/logos/large/2x/dakar-rally-1-logo-png-transparent.png',
    location: 'Arabia Saudyjska',
    category: 'Motocykl, Quad',
    image: 'https://img.aso.fr/core_app/img-motorSports-dak-jpg/20260111dak3006-jennif-2cbd/206825/0:0,1200:800-1000-0-70/0351d',
    linkText: 'Zobacz na Dakar.com',
    linkUrl: 'https://www.dakar.com',
    platformLogo: dakarLogo,
  },
];