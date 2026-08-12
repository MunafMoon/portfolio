import { useState } from "react";
import { FiLinkedin, FiMail } from "react-icons/fi";
import styles from "../styles/Contact.module.css";

const initialFormState = {
  name: "",
  email: "",
  message: ""
};

function Contact() {
  const [values, setValues] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (formValues) => {
    const nextErrors = {};

    if (!formValues.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!formValues.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formValues.message.trim()) {
      nextErrors.message = "Please add a short message.";
    } else if (formValues.message.trim().length < 20) {
      nextErrors.message = "Please write at least 20 characters.";
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    setErrors(validate(nextValues));
    setIsSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setIsSubmitted(true);
      setValues(initialFormState);
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.content}>
        <div className={styles.copyBlock}>
          <span className={styles.kicker}>Let&apos;s Connect</span>
          <h2>Have a product idea, frontend challenge, or collaboration in mind?</h2>
          <p>
            I enjoy building interfaces and systems that are both user-friendly and engineering-friendly. If you want to
            talk about a role, project, or partnership, reach out here.
          </p>
          <div className={styles.quickLinks}>
            <a href="https://www.linkedin.com/in/munaf-mansuri-b02b12b1/" target="_blank" rel="noreferrer">
              <FiLinkedin />
              LinkedIn
            </a>
            <a href="mailto:munaf.mansuri5@gmail.com">
              <FiMail />
              Email
            </a>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <label className={styles.field}>
            <span>Name</span>
            <input
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              placeholder="Your name"
            />
            {errors.name ? <small id="name-error">{errors.name}</small> : null}
          </label>

          <label className={styles.field}>
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              placeholder="you@example.com"
            />
            {errors.email ? <small id="email-error">{errors.email}</small> : null}
          </label>

          <label className={styles.field}>
            <span>Message</span>
            <textarea
              name="message"
              value={values.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              placeholder="Tell me a little about what you're building."
              rows="6"
            />
            {errors.message ? <small id="message-error">{errors.message}</small> : null}
          </label>

          <button type="submit" className={styles.submitButton}>
            Send Message
          </button>
          {isSubmitted ? <p className={styles.success}>Thanks, your message passed client-side validation and is ready to wire to a backend.</p> : null}
        </form>
      </div>
    </section>
  );
}

export default Contact;
