import { useState } from 'react';
import { CheckCircle2, ChevronDown, Send } from 'lucide-react';
import { submitContactMessage } from '@services/portfolio.service.js';
import styles from './ContactFormPanel.module.css';

export function ContactFormPanel({ subjects = [] }) {
  const defaultSubject = subjects[0] || 'Consulta general';

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: defaultSubject,
    message: '',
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

    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus('error');
      setFeedback('Completa tu nombre, correo y mensaje antes de enviar.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      await submitContactMessage({
        name: formState.name.trim(),
        email: formState.email.trim(),
        subject: formState.subject || defaultSubject,
        message: formState.message.trim(),
      });
      setStatus('success');
      setFeedback('Mensaje enviado correctamente. Te responderé pronto.');
      setFormState({
        name: '',
        email: '',
        subject: defaultSubject,
        message: '',
      });
    } catch {
      setStatus('error');
      setFeedback('No se pudo enviar el mensaje. Inténtalo de nuevo.');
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
              required
            />
          </label>

          {/* Campo 2: Correo */}
          <label className={styles.fieldBar}>
            <span className={styles.fieldLabel}>Correo</span>
            <input
              type="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
              placeholder="tu@correo.com"
              className={styles.fieldInput}
              autoComplete="email"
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
              >
                {(subjects.length > 0 ? subjects : [defaultSubject]).map((option) => (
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
