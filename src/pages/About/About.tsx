import { useEffect } from 'react';
import styles from './About.module.css';
import { teamMembers } from '../../data/teamMembers';
import { TeamMemberCard } from '../../components/TeamMemberCard/TeamMemberCard';

export const About = () => {
    useEffect(() => {
        document.title = 'More Passion - O nas';
    }, []);

    return (
        <>
            <section>
                <h1>O projekcie</h1>
                <p className={styles.projectDescription}>
                    More Passion to projekt promujący aktywność fizyczną wśród dzieci i młodzieży. Coraz więcej czasu spędzamy przed ekranami, a nasze życie w dużej mierze przenosi się do internetu. Media społecznościowe często zastępują bezpośrednie kontakty, przez co młodym ludziom trudniej nawiązywać nowe znajomości i budować relacje. Wielu z nich nie wie również, jak znaleźć pasję, która da im motywację do działania i pozwoli ciekawie spędzać czas.

                    W ramach projektu tworzymy stronę internetową z informacjami o sportach, lokalnych klubach, miejscach treningowych i możliwościach zapisów. W mediach społecznościowych będą opublikowane nagrania prezentujące ciekawe, również mniej popularne dyscypliny. Zorganizujemy także eventy promujące stronę i zachęcające do aktywnego stylu życia. Naszymi beneficjentami będą uczniowie szkół podstawowych i młodzież z pierwszych lat liceum.

                    Chcemy pokazać, że sport to nie tylko ruch, ale również szansa na poznanie nowych przyjaciół i rozwój osobisty!
                </p>
            </section>
            <hr/>
            <section>
                <h1>Zespol projektu</h1>
                <div className={styles.teamList}>
                    {teamMembers.map((member) => (
                        <TeamMemberCard key={member.id} member={member} />
                    ))}
                </div>
            </section>
        </>
    );
}