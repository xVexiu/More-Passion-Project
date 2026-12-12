import type { SportEvent } from '../../data/sportEvents';
import styles from './EventCard.module.css';

interface EventCardProps {
    event: SportEvent;
}

export const EventCard = ({ event }: EventCardProps) => {
    return (
        <div className={styles.eventCard}>
            {event.image && (
                <div className={styles.eventImageWrapper}>
                    <img
                        src={event.image}
                        alt={event.title}
                        onError={(e) => {
                            const wrapper = e.currentTarget.parentElement;
                            if (wrapper) {
                                wrapper.style.display = 'none';
                            }
                        }}
                    />
                    <div className={styles.gradientOverlay}></div>
                </div>
            )}
            <div className={styles.eventDetails}>
                <div className={styles.heading}>
                    {event.logo && (
                        <img
                            src={event.logo}
                            alt={`Logo ${event.title}`}
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                            }}
                        />
                    )}
                    <h2 className={styles.eventTitle}>{event.title}</h2>
                </div>
                <p className={styles.eventDescription}>{event.description}</p>
                <div className={styles.additionalInformations}>
                    <p className={styles.eventDate}>
                        <svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" width="512" height="512">
                            <path d="M10,22.5c0,.829-.671,1.5-1.5,1.5h-3c-3.033,0-5.5-2.467-5.5-5.5V7.5C0,4.467,2.467,2,5.5,2h.5v-.5c0-.829,.671-1.5,1.5-1.5s1.5,.671,1.5,1.5v.5h6v-.5c0-.829,.672-1.5,1.5-1.5s1.5,.671,1.5,1.5v.5h.5c3.032,0,5.5,2.467,5.5,5.5,0,.829-.672,1.5-1.5,1.5H3v9.5c0,1.378,1.122,2.5,2.5,2.5h3c.829,0,1.5,.671,1.5,1.5Zm14-5c0,3.59-2.91,6.5-6.5,6.5s-6.5-2.91-6.5-6.5,2.91-6.5,6.5-6.5,6.5,2.91,6.5,6.5Zm-4.156,.223l-.844-.844v-1.379c0-.828-.672-1.5-1.5-1.5s-1.5,.672-1.5,1.5v1.793c0,.53,.211,1.039,.586,1.414l1.137,1.137c.586,.586,1.535,.586,2.121,0,.586-.586,.586-1.535,0-2.121Z"/>
                        </svg>
                        <span>{event.date}</span>
                    </p>
                    <p className={styles.eventLocation}>
                        <svg xmlns="http://www.w3.org/2000/svg" id="Filled" viewBox="0 0 24 24" width="512" height="512">
                            <path d="M12,.042a9.992,9.992,0,0,0-9.981,9.98c0,2.57,1.99,6.592,5.915,11.954a5.034,5.034,0,0,0,8.132,0c3.925-5.362,5.915-9.384,5.915-11.954A9.992,9.992,0,0,0,12,.042ZM12,14a4,4,0,1,1,4-4A4,4,0,0,1,12,14Z"/>
                        </svg>
                        <span>{event.location}</span>
                    </p>
                    <p className={styles.eventCategory}>
                        <svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" width="512" height="512">
                            <path d="M23,12.5A1.5,1.5,0,0,1,21.5,14H18.63a3.516,3.516,0,0,1-3-1.7l-1.225-2.034-1.79,4.363,2.614,1.487A3.507,3.507,0,0,1,17,19.163V22.5a1.5,1.5,0,0,1-3,0V19.163a.5.5,0,0,0-.252-.434L9.666,16.406a3.511,3.511,0,0,1-1.427-4.322L9.5,9H7.736a.5.5,0,0,0-.447.277L5.842,12.171a1.5,1.5,0,0,1-2.684-1.342L4.605,7.935A3.483,3.483,0,0,1,7.736,6H13.36a3.516,3.516,0,0,1,3,1.7L18.2,10.758A.5.5,0,0,0,18.63,11H21.5A1.5,1.5,0,0,1,23,12.5ZM8.057,16.85a1.5,1.5,0,0,0-1.95.836A.5.5,0,0,1,5.643,18H3.5a1.5,1.5,0,0,0,0,3H5.643a3.484,3.484,0,0,0,3.25-2.2A1.5,1.5,0,0,0,8.057,16.85ZM14.5,5A2.5,2.5,0,1,0,12,2.5,2.5,2.5,0,0,0,14.5,5Z"/>
                        </svg>
                        <span>{event.category}</span>
                    </p>
                </div>
                <a href={event.linkUrl} target="_blank" rel="noopener noreferrer" className={styles.eventLink}>
                    {event.platformLogo && (
                        <span
                            className={styles.eventLogoMask}
                            role="img"
                            aria-label={event.title}
                            style={{
                                WebkitMaskImage: `url("${event.platformLogo}")`,
                                maskImage: `url("${event.platformLogo}")`,
                            }}
                        />
                    )}
                    {event.linkText}
                </a>
            </div>
        </div>
    );
};