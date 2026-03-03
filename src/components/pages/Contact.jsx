import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Phone } from 'lucide-react';
import emailjs from 'emailjs-com';


const Contact = ({ darkMode }) => {
  const [formData, setFormData] = useState({
  name: '',
  email: '',
  message: '',
});

const handleSubmit = (e) => {
  e.preventDefault();
  if (!formData.name || !formData.email || !formData.message)
    return alert('Please fill all fields');

  setFormStatus('sending');

  emailjs
    .send(
      'service_j3xkavy',
      'template_fkar0zi',
      {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
      },
      'XikqUd16fsAAVfpKz'
    )
    .then(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });

      // ✅ Reset the button text back to "Send Mesage" after 3 seconds
      setTimeout(() => {
        setFormStatus('idle');
      }, 3000);
    })
    .catch(() => {
      setFormStatus('error');

      // ✅ Also reset from "Error" state after 3 seconds
      setTimeout(() => {
        setFormStatus('idle');
      }, 3000);
    });
};

const [formStatus, setFormStatus] = useState('idle');
  return (
    <section className={`min-h-screen py-20 ${darkMode ? 'bg-gradient-to-b from-gray-900 to-black' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className={`text-4xl md:text-5xl font-bold text-center mb-16 ${darkMode ? 'text-yellow-400' : 'text-blue-600'}`}>Get In Touch</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Let's Work Together</h3>
                <p className={`text-lg mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!</p>
                <div className="space-y-4">
                  {[
                    { Icon: Mail, label: 'Email', value: 'khandelwalronit0307@gmail.com' },
                    { Icon: Phone, label: 'Phone', value: '+91 7980553880' },
                    { Icon: MapPin, label: 'Location', value: 'Kolkata, India' }
                  ].map(({ Icon, label, value }, i) => (
                    <div key={i} className="flex items-center space-x-4">
                      <div className={`p-3 rounded-full ${darkMode ? 'bg-yellow-400/20 text-yellow-400' : 'bg-blue-100 text-blue-600'}`}><Icon size={24} /></div>
                      <div>
                        <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{label}</p>
                        <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={`rounded-2xl p-8 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
                <div className="space-y-6">
                  <div>
                    <label className={`block mb-2 font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Name</label>
                    <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-colors ${darkMode ? 'bg-gray-800 border-gray-700 text-white focus:border-yellow-400' : 'bg-white border-gray-300 text-gray-900 focus:border-blue-600'}`} />
                  </div>
                  <div>
                    <label className={`block mb-2 font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Email</label>
                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-colors ${darkMode ? 'bg-gray-800 border-gray-700 text-white focus:border-yellow-400' : 'bg-white border-gray-300 text-gray-900 focus:border-blue-600'}`} />
                  </div>
                  <div>
                    <label className={`block mb-2 font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Message</label>
                    <textarea rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-colors ${darkMode ? 'bg-gray-800 border-gray-700 text-white focus:border-yellow-400' : 'bg-white border-gray-300 text-gray-900 focus:border-blue-600'}`} />
                  </div>
                  <button onClick={handleSubmit} disabled={formStatus === 'sending'} className={`w-full px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 ${darkMode ? 'bg-yellow-400 text-black hover:bg-yellow-300' : 'bg-blue-600 text-white hover:bg-blue-700'} disabled:opacity-50 disabled:cursor-not-allowed`}>
                    {formStatus === 'sending' ? 'Sending...' : formStatus === 'success' ? 'Message Sent!' : 'Send Message'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
  );
};

export default Contact;
