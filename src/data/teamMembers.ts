import antekImage from '../assets/teamMembers/antek.jpg';
import aniaImage from '../assets/teamMembers/ania.jpg';
import zosiaImage from '../assets/teamMembers/zosia.jpg';
import mikolajImage from '../assets/teamMembers/mikolaj.jpg';
import filipImage from '../assets/teamMembers/filip.jpg';
import wiktorImage from '../assets/teamMembers/wiktor.jpg';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
  instagramUrl?: string;
}

export const teamMembers: TeamMember[] = [
    {
        id: '1',
        name: 'Antek',
        role: 'Lider',
        description: '(brak opisu)',
        image: antekImage,
        instagramUrl: 'https://www.instagram.com/antonipie_/',
    },
    {
        id: '2',
        name: 'Ania',
        role: 'Marketing',
        description: 'Hej, jestem Ania! Moją największą pasją jest taniec, który trenuję w tarnobrzeskich grupach tanecznych. Najlepiej odnajduję się w takich stylach jak hip-hop i dancehall. Poza tańcem uwielbiam aktywnie spędzać czas. Od dziecka pasjonuje mnie jazda na rowerze górskim, szczególnie na długich dystansach, a zimą chętnie zamieniam rower na narty. Sport daje mi mnóstwo radości i energii oraz jest nieodłączną częścią mojego życia!',
        image: aniaImage,
        instagramUrl: 'https://www.instagram.com/ania.glaz_/',
    },
    {
        id: '3',
        name: 'Zosia',
        role: 'Marketing',
        description:
        'Hejka, jestem Zosia. Uwielbiam tańczyć, robię to od czterech lat. Tańczę takie style jak hip hop i stage dance. Oprócz tego kocham jeździć na nartach. Jazdą zarazili mnie rodzice kiedy miałam cztery lata i od tego czasu,  nie wyobrażam sobie roku bez jazdy na nartach. Sport sprawia mi przyjemność i jest moją ulubioną alternatywą spędzania wolnego czasu.',
        image: zosiaImage,
        instagramUrl: 'https://www.instagram.com/zosia_bieleckaa/'
    },
    {
        id: '4',
        name: 'Mikołaj',
        role: 'Software Engineer',
        description: 'Hej, jestem Mikołaj! Od dziecka interesuję się sportem i uwielbiam aktywnie spędzać wolny czas. Zimą najchętniej wybieram się na stok, bo uwielbiam jeździć na snowboardzie jeżdżę już od piątego roku życia. W cieplejsze dni uwielbiam grać w tenisa oraz uprawiać różnego rodzaju sporty wodne np serfować pływać na kitesurfing i wakeboarding. Sport daje mi wiele satysfakcji, pozwala oderwać się od codzienności i motywuje do podejmowania nowych wyzwań.',
        image: mikolajImage,
        instagramUrl: 'https://www.instagram.com/miko_baran/'
    },
    {
        id: '5',
        name: 'Filip',
        role: 'Programista',
        description: '(brak opisu)',
        image: filipImage,
        instagramUrl: 'https://www.instagram.com/xv3x1u/'
    },
    {
        id: '6',
        name: 'Wiktor',
        role: 'Montażysta',
        description: '(brak opisu)',
        image: wiktorImage,
        instagramUrl: 'https://www.instagram.com/wikt0rek_pv/'
    }
];