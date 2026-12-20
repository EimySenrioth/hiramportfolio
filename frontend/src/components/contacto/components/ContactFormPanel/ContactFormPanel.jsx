import { useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, Send } from 'lucide-react';
import { submitContactMessage } from '@services/portfolio.service.js';
import { CONTACT_SUBJECTS } from '../../constants/subjects.js';
import styles from './ContactFormPanel.module.css';

export function ContactFormPanel({ subjects = CONTACT_SUBJECTS }) {
  const allowedSubjects = subjects.length > 0 ? subjects : CONTACT_SUBJECTS;
  const defaultSubject = allowedSubjects[0];

  const emailInputRef = useRef(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: defaultSubject,
    message: '',
    hp_contact: '',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [feedback, setFeedback] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const INVISIBLES = /[\u200B-\u200D\u2060\uFEFF\u202A-\u202E\u2066-\u2069]/g;
    const limpio = (s) => s.normalize('NFKC').replace(INVISIBLES, '').trim();

    const trimmedName = limpio(formState.name);
    const trimmedEmail = formState.email.trim();
    const trimmedSubject = limpio(formState.subject);
    const trimmedMessage = limpio(formState.message);

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setStatus('error');
      setFeedback('Completa tu nombre, correo, asunto y mensaje antes de enviar.');
      return;
    }

    if (!allowedSubjects.includes(trimmedSubject)) {
      setStatus('error');
      setFeedback('Selecciona un asunto válido.');
      return;
    }

    if (emailInputRef.current && !emailInputRef.current.checkValidity()) {
      setStatus('error');
      setFeedback('Introduce un correo electrónico válido.');
      return;
    }

    if (trimmedName.length > 100) {
      setStatus('error');
      setFeedback('El nombre no puede superar los 100 caracteres.');
      return;
    }

    if (trimmedEmail.length > 254) {
      setStatus('error');
      setFeedback('El correo electrónico no puede superar los 254 caracteres.');
      return;
    }

    if (trimmedMessage.length > 3000) {
      setStatus('error');
      setFeedback('El mensaje no puede superar los 3000 caracteres.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      await submitContactMessage({
        name: trimmedName,
        email: trimmedEmail,
        subject: trimmedSubject,
        message: trimmedMessage,
        hp_contact: formState.hp_contact,
      });
      setStatus('success');
      setFeedback('Mensaje enviado correctamente. Te responderé pronto.');
      setFormState({
        name: '',
        email: '',
        subject: defaultSubject,
        message: '',
        hp_contact: '',
      });
    } catch (error) {
      setStatus('error');
      const status = error?.status;
      if (status === 400) {
        setFeedback(
          error?.serverMessage || 'Revisa los datos ingresados antes de enviar.',
        );
      } else if (status === 409) {
        setFeedback(
          'Ya recibimos este mensaje recientemente. Si necesitas agregar algo, intenta en unos minutos.',
        );
      } else if (status === 413) {
        setFeedback(
          'El mensaje es demasiado grande. Intenta acortarlo un poco.',
        );
      } else if (status === 429) {
        setFeedback(
          'Alcanzaste el límite de envíos de hoy. Escríbeme por LinkedIn o a mi correo directo.',
        );
      } else if (status === 503) {
        setFeedback(
          'El formulario no está disponible por hoy. Escríbeme por LinkedIn o a mi correo directo.',
        );
      } else {
        setFeedback('No se pudo enviar el mensaje. Inténtalo de nuevo.');
      }
    }
  };

  return (
    <div className={styles.cardStack}>
      <div className={styles.backLayer} aria-hidden="true" />

      <form className={styles.frontCard} onSubmit={handleSubmit} noValidate>
        <div className={styles.formHeader}>
          <span className={styles.formKicker}>Formulario directo</span>
          <h3 className={styles.formTitle}>Envíame un mensaje</h3>
        </div>

        <div className={styles.fieldsStack}>
          {/* Campo honeypot oculto para bots */}
          <input
            type="text"
            name="hp_contact"
            value={formState.hp_contact}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-9999px',
              width: '1px',
              height: '1px',
              opacity: 0,
              pointerEvents: 'none',
            }}
          />

          {/* Campo 1: Nombre */}
          <label className={styles.fieldBar}>
            <span className={styles.fieldLabel}>Nombre</span>
            <input
              type="text"
              name="name"
              value={formState.name}
              onChange={handleChange}
              placeholder="Tu nombre completo"
              className={styles.fieldInput}
              autoComplete="name"
              maxLength={100}
              required
            />
          </label>

          {/* Campo 2: Correo */}
          <label className={styles.fieldBar}>
            <span className={styles.fieldLabel}>Correo</span>
            <input
              ref={emailInputRef}
              type="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
              placeholder="tu@correo.com"
              className={styles.fieldInput}
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>

          {/* Campo 3: Asunto */}
          <label className={styles.fieldBar}>
            <span className={styles.fieldLabel}>Asunto</span>
            <div className={styles.selectWrap}>
              <select
                name="subject"
                value={formState.subject}
                onChange={handleChange}
                className={styles.fieldSelect}
                required
              >
                {allowedSubjects.map((option) => (
                  <option key={option} value={option} className={styles.selectOption}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className={styles.selectChevron} aria-hidden="true" />
            </div>
          </label>

          {/* Campo 4: Mensaje */}
          <label className={`${styles.fieldBar} ${styles.fieldBarTextarea}`}>
            <span className={styles.fieldLabel}>Mensaje</span>
            <textarea
              name="message"
              value={formState.message}
              onChange={handleChange}
              placeholder="Cuéntame sobre tu proyecto, vacante o idea..."
              rows={4}
              maxLength={3000}
              className={styles.fieldTextarea}
              required
            />
          </label>
        </div>

        {feedback && (
          <p
            className={`${styles.feedback} ${
              status === 'success' ? styles.feedbackSuccess : styles.feedbackError
            }`}
            role="status"
          >
            {status === 'success' && <CheckCircle2 size={16} aria-hidden="true" />}
            <span>{feedback}</span>
          </p>
        )}

        <div className={styles.submitRow}>
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={status === 'submitting'}
          >
            <span className={styles.submitIconBadge} aria-hidden="true">
              <Send size={18} strokeWidth={2.2} />
            </span>
            <span className={styles.submitLabel}>
              {status === 'submitting' ? 'Enviando...' : 'Enviar mensaje'}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
