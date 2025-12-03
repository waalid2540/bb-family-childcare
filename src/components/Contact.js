import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Sending...');

    // EmailJS configuration - YOU NEED TO SET THESE UP
    const serviceID = 'YOUR_SERVICE_ID';
    const templateID = 'YOUR_TEMPLATE_ID';
    const publicKey = 'YOUR_PUBLIC_KEY';

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      message: formData.message,
      to_email: 'aishaawadir@gmail.com'
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setStatus('Message sent successfully! We will contact you soon.');
        setFormData({ name: '', email: '', phone: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
      }, (error) => {
        console.log('FAILED...', error);
        setStatus('Failed to send message. Please call us at (801) 227-9528 or email aishaawadir@gmail.com');
        setTimeout(() => setStatus(''), 5000);
      });
  };

  return (
    <div className="contact section">
      <h2>Let's Chat! 🍂🧸</h2>
      <div className="contact-content">
        <div className="contact-info">
          <h3>We'd Love to Hear From You! 🍁</h3>
          <p>Have questions? Want to visit our home? Just want to say hi? We're here! Give us a call, send a message, or stop by anytime. We can't wait to meet you and your little ones! 🧸🎃</p>

          <div className="info-item">
            <h4>📍 Address</h4>
            <p>4887 Marianna St<br />Taylorsville, UT</p>
          </div>

          <div className="info-item">
            <h4>📞 Phone</h4>
            <p>(801) 227-9528</p>
          </div>

          <div className="info-item">
            <h4>✉️ Email</h4>
            <p>aishaawadir@gmail.com</p>
          </div>

          <div className="info-item">
            <h4>🕐 Hours</h4>
            <p>Monday - Friday: 6:00 AM - 11:00 PM<br />
            Saturday - Sunday: Closed</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send us a Message 📝</h3>

          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary">Send Message 💌</button>
          {status && <p className="status-message">{status}</p>}
        </form>
      </div>
    </div>
  );
}

export default Contact;
