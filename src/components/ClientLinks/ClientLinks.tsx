import { clients } from '../../data/clients';
import styles from './ClientLinks.module.css';

function InstagramIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function ClientLinks() {
  if (clients.length === 0) return null;

  return (
    <ul className={styles.list}>
      {clients.map(client => (
        <li key={client.url}>
          <a
            href={client.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.card}
            aria-label={`${client.name} on ${client.platform} (opens in a new tab)`}
          >
            <span className={styles.top}>
              <InstagramIcon />
              <span className={styles.handle}>@{client.handle}</span>
            </span>
            <span className={styles.name}>{client.name}</span>
            <span className={styles.description}>{client.description}</span>
            <span className={styles.cta}>View on {client.platform} ↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
