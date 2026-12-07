import { useState } from 'react';
import { Send } from 'lucide-react';
import { organization } from '../../data/content';

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: 'General enquiry', message: '', consent: false });
  const privacyRequest = `mailto:${organization.contact.email}?subject=Privacy%20policy%20request`;

  const update = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const submit = (event) => {
    event.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;
    window.location.href = `mailto:${organization.contact.email}?subject=${encodeURIComponent(`KOLILEC website: ${form.subject}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return <form className="contact-form" onSubmit={submit}>
    <div className="form-top"><span>GET IN TOUCH</span><small>WE'LL BE GLAD TO HEAR FROM YOU</small></div>
    <label>Your name<input name="name" value={form.name} onChange={update} placeholder="Full name" required/></label>
    <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label>
    <label>What would you like to discuss?
      <select name="subject" value={form.subject} onChange={update}>
        <option>General enquiry</option><option>Volunteering</option><option>Partnership</option>
        <option>House of Voices</option><option>Artika</option><option>Watu Wote Soko</option><option>HINT Connect</option>
      </select>
    </label>
    <label>Your message<textarea name="message" value={form.message} onChange={update} placeholder="Tell us a little about what you have in mind..." rows="4" required/></label>
    <label className="consent">
      <input type="checkbox" name="consent" checked={form.consent} onChange={update} required/>
      <span>I have read and understand the <a href={privacyRequest}>privacy policy</a>.</span>
    </label>
    <button className="btn btn-dark" type="submit">Submit <Send size={16}/></button>
    {sent && <p className="form-note">Your email application should open with your message ready to send.</p>}
    <p className="form-privacy">This form prepares an email in your email application. It does not store submissions on this website.</p>
  </form>;
}
