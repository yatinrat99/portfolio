import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail, FiSend } from "react-icons/fi";
import SectionHeader from "./SectionHeader.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import profile from "../data/profile.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 10;

// EmailJS settings come from Vite environment variables (see .env.example).
// The public key is designed to be used in frontend code; never put a private key here.
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status !== "idle") setStatus("idle");
  };

  // Errors are stored as translation keys so messages follow the active language
  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = "errorName";
    if (!formData.email.trim() || !EMAIL_RE.test(formData.email.trim()))
      next.email = "errorEmail";
    if (!formData.message.trim()) next.message = "errorMessage";
    else if (formData.message.trim().length < MIN_MESSAGE_LENGTH)
      next.message = "errorMessageShort";
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;

    setIsSending(true);
    setStatus("idle");

    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error(
          "EmailJS environment variables are missing. Check your .env file.",
        );
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          reply_to: formData.email.trim(),
          message: formData.message.trim(),
          to_email: profile.email,
        },
        { publicKey },
      );

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      // Technical details go to the console only; the visitor sees a friendly message.
      console.error("Contact form error:", error);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <SectionHeader
          index={7}
          id="contact-title"
          label={c.label}
          heading={c.heading}
        />

        <div className="contact-grid">
          <div data-reveal>
            <p className="contact-sub">{c.sub}</p>

            <ul className="social-list">
              <li>
                <a
                  className="social-link"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub aria-hidden="true" /> {c.github}
                </a>
              </li>
              <li>
                <a
                  className="social-link"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedin aria-hidden="true" /> {c.linkedin}
                </a>
              </li>
              <li>
                <a className="social-link" href={`mailto:${profile.email}`}>
                  <FiMail aria-hidden="true" /> {c.emailLink}
                </a>
              </li>
            </ul>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            data-reveal
          >
            <div className="field">
              <label htmlFor="name">{c.name}</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder={c.namePlaceholder}
                value={formData.name}
                onChange={handleChange}
                disabled={isSending}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p className="field-error" id="name-error">
                  {c[errors.name]}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="email">{c.email}</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={c.emailPlaceholder}
                value={formData.email}
                onChange={handleChange}
                disabled={isSending}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p className="field-error" id="email-error">
                  {c[errors.email]}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="message">{c.message}</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder={c.messagePlaceholder}
                value={formData.message}
                onChange={handleChange}
                disabled={isSending}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <p className="field-error" id="message-error">
                  {c[errors.message]}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSending}
              aria-busy={isSending}
            >
              {isSending ? c.sending : c.send}
              <FiSend aria-hidden="true" className="btn-icon" />
            </button>

            <p
              className={`form-status ${status === "error" ? "is-error" : ""} ${status === "success" ? "is-success" : ""}`}
              role="status"
              aria-live="polite"
            >
              {status === "success"
                ? c.success
                : status === "error"
                  ? c.error
                  : ""}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
