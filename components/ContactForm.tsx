'use client';

import { useId, useState, type FormEvent } from 'react';
import { contactSchema } from '@/lib/validation';
import { Icon } from '@/components/ui/Icon';
import styles from './ContactForm.module.scss';

interface ContactFormProps {
  nameLabel?: string;
  emailLabel?: string;
  messageRows?: number;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export function ContactForm({
  nameLabel = 'Name',
  emailLabel = 'Email',
  messageRows = 5,
}: ContactFormProps) {
  const formId = useId();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== 'website' && fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        name: flattened.name?.[0],
        email: flattened.email?.[0],
        subject: flattened.subject?.[0],
        message: flattened.message?.[0],
      });
      setStatusMessage({
        type: 'error',
        text: 'Please review the highlighted fields before sending.',
      });
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatusMessage({
          type: 'error',
          text:
            data.error ||
            'Unable to send your message right now. Please try again later.',
        });
        return;
      }

      setValues(INITIAL_VALUES);
      setFieldErrors({});
      setStatusMessage({
        type: 'success',
        text:
          data.message ||
          'Thank you! Your message has been sent successfully.',
      });
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Network error while sending your message. Please check your connection and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const nameId = `${formId}-name`;
  const emailId = `${formId}-email`;
  const subjectId = `${formId}-subject`;
  const messageId = `${formId}-message`;
  const websiteId = `${formId}-website`;

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={websiteId}>Website</label>
        <input
          id={websiteId}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => handleChange('website', e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor={nameId} className={styles.label}>
          {nameLabel}
        </label>
        <input
          id={nameId}
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Your full name"
          value={values.name}
          onChange={(e) => handleChange('name', e.target.value)}
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? `${nameId}-error` : undefined}
          className={styles.input}
        />
        {fieldErrors.name ? (
          <span id={`${nameId}-error`} className={styles.fieldError} role="alert">
            {fieldErrors.name}
          </span>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor={emailId} className={styles.label}>
          {emailLabel}
        </label>
        <div className={styles.inputWrap}>
          <span className={styles.leadingIcon} aria-hidden="true">
            <Icon name="mail" size={18} />
          </span>
          <input
            id={emailId}
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `${emailId}-error` : undefined}
            className={`${styles.input} ${styles.inputWithIcon}`}
          />
        </div>
        {fieldErrors.email ? (
          <span id={`${emailId}-error`} className={styles.fieldError} role="alert">
            {fieldErrors.email}
          </span>
        ) : null}
      </div>

      <div className={`${styles.field} ${styles.fullSpan}`}>
        <label htmlFor={subjectId} className={styles.label}>
          Subject
        </label>
        <input
          id={subjectId}
          name="subject"
          type="text"
          required
          placeholder="Internship inquiry, project collaboration, or mentorship"
          value={values.subject}
          onChange={(e) => handleChange('subject', e.target.value)}
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? `${subjectId}-error` : undefined}
          className={styles.input}
        />
        {fieldErrors.subject ? (
          <span
            id={`${subjectId}-error`}
            className={styles.fieldError}
            role="alert"
          >
            {fieldErrors.subject}
          </span>
        ) : null}
      </div>

      <div className={`${styles.field} ${styles.fullSpan}`}>
        <label htmlFor={messageId} className={styles.label}>
          Message
        </label>
        <textarea
          id={messageId}
          name="message"
          rows={messageRows}
          required
          placeholder="Tell me about the role, project scope, or how we can collaborate..."
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? `${messageId}-error` : undefined}
          className={styles.textarea}
        />
        {fieldErrors.message ? (
          <span
            id={`${messageId}-error`}
            className={styles.fieldError}
            role="alert"
          >
            {fieldErrors.message}
          </span>
        ) : null}
      </div>

      <div className={styles.actions}>
        <button
          type="submit"
          disabled={isSubmitting}
          className={styles.submitBtn}
        >
          <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
          <Icon name="chevron_right" size={18} />
        </button>

        {statusMessage ? (
          <p
            role={statusMessage.type === 'error' ? 'alert' : 'status'}
            aria-live="polite"
            className={
              statusMessage.type === 'success'
                ? styles.feedbackSuccess
                : styles.feedbackError
            }
          >
            {statusMessage.text}
          </p>
        ) : null}
      </div>
    </form>
  );
}
