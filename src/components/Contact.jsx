import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSubmitted(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter a message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    return newErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSending(true);
    setSubmitted(false);

    try {
      const netlifyFormData = new URLSearchParams();

      netlifyFormData.append("form-name", "contact");
      netlifyFormData.append("name", formData.name);
      netlifyFormData.append("email", formData.email);
      netlifyFormData.append("message", formData.message);

      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: netlifyFormData.toString(),
      });

      if (!response.ok) {
        throw new Error("Form submission failed.");
      }

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setSubmitted(false);

      setErrors({
        form: "Something went wrong. Please try again later.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* Heading */}
        <div className="contact-heading">
          <div>
            <p className="contact-label">
              Get In Touch
            </p>

            <h2 className="contact-title">
              Let's work
              <br />
              together.
            </h2>
          </div>

          <p className="contact-introduction">
            Have a project, opportunity or question?
            Feel free to reach out. I would be happy
            to hear from you.
          </p>
        </div>

        <div className="contact-content">

          {/* Contact Information */}
          <div className="contact-info">

            <div className="contact-info-item">
              <span className="contact-info-label">
                Email
              </span>

              <a href="mailto:batrissya.yahya@gmail.com">
                batrissya.yahya@gmail.com
              </a>
            </div>

            <div className="contact-info-item">
              <span className="contact-info-label">
                Location
              </span>

              <p>
                Malaysia
              </p>
            </div>

            <div className="contact-info-item">
              <span className="contact-info-label">
                Currently
              </span>

              <p>
                Software Engineering Student at
                Universiti Pendidikan Sultan Idris (UPSI)
              </p>
            </div>

          </div>

          {/* Contact Form */}
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
          >

            {/* Required by Netlify */}
            <input
              type="hidden"
              name="form-name"
              value="contact"
            />

            {/* Name */}
            <div className="form-group">
              <label htmlFor="name">
                Name
              </label>

              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className={errors.name ? "input-error" : ""}
              />

              {errors.name && (
                <p className="form-error">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">
                Email
              </label>

              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className={errors.email ? "input-error" : ""}
              />

              {errors.email && (
                <p className="form-error">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Message */}
            <div className="form-group">
              <label htmlFor="message">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me a little about your message..."
                rows="6"
                className={errors.message ? "input-error" : ""}
              />

              {errors.message && (
                <p className="form-error">
                  {errors.message}
                </p>
              )}
            </div>

            {/* General error */}
            {errors.form && (
              <p className="form-error">
                {errors.form}
              </p>
            )}

            {/* Success */}
            {submitted && (
              <p className="form-success">
                Thank you! Your message has been submitted.
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="contact-submit"
              disabled={sending}
            >
              {sending ? "Sending..." : "Send Message"}
              <span>↗</span>
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;