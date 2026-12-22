import { MirrorBackground } from '@components/common/MirrorBackground/MirrorBackground.jsx';
import { contactMock } from '@content/contact.content.js';
import { ContactFormPanel } from './components/ContactFormPanel/ContactFormPanel.jsx';
import { ContactSocialCard } from './components/ContactSocialCard/ContactSocialCard.jsx';
import styles from './ContactoSection.module.css';

export function ContactoSection({ contactData = contactMock }) {
  return (
    <section className={styles.section} aria-label="Sección de contacto">
      <MirrorBackground />

      <div className={styles.inner}>
        <ContactSocialCard contactData={contactData} />
        <ContactFormPanel subjects={contactData?.subjects || []} />
      </div>
    </section>
  );
}
