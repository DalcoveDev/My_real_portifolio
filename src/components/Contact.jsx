import emailIcon from '../assets/logos/icons8-email-100.png';
import phoneIcon from '../assets/logos/icons8-phone-48.png';
import locationIcon from '../assets/logos/icons8-location-100.png';
import linkedinIcon from '../assets/logos/icons8-portfolio-50.png'; // Using portfolio icon as LinkedIn replacement
import githubIcon from '../assets/logos/icons8-github-50.png';
import instagram from '../assets/logos/instagram.webp';
import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const form = useRef();
  const [status, setStatus] = useState({
    message: '',
    isError: false,
    isSubmitting: false
  });

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus({ message: '', isError: false, isSubmitting: true });

    emailjs
      .sendForm('service_1wkes1j', 'template_98r9io5', form.current, {
        publicKey: 'jq1eQvZvnsxlw8F42',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          setStatus({
            message: 'Your message has been sent successfully!',
            isError: false,
            isSubmitting: false
          });
          form.current.reset();
        },
        (error) => {
          console.log('FAILED...', error.text);
          setStatus({
            message: `Failed to send message: ${error.text}`,
            isError: true,
            isSubmitting: false
          });
        },
      );
  };

  return (
    <section id="contact" className="py-20 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a project in mind or just want to chat? I'd love to hear from you. 
            Send me a message and I'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Let's Connect</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">    
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <img src={emailIcon} alt="Email" className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <p className="text-gray-600">ingabiredalcove@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <img src={phoneIcon} alt="Phone" className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Phone</p>
                    <p className="text-gray-600">+250 794289360</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <img src={locationIcon} alt="Location" className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Location</p>
                    <p className="text-gray-600">Kicukiro/Kigali/Rwanda</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-blue-100 hover:scale-110 transition-all duration-200"
              >
                <img src={linkedinIcon} alt="LinkedIn" className="w-6 h-6" />
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-blue-100 hover:scale-110 transition-all duration-200"
              >
                <img src={githubIcon} alt="GitHub" className="w-6 h-6" />
              </a>
             
              <a
                href="https://www.instagram.com/_dalcov_"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-blue-100 hover:scale-110 transition-all duration-200"
              >
                <img src={instagram} alt="instagram" className="w-6 h-6" />
              </a>
              
            </div>
          </div>

          <div>
          
          
<form ref={form} onSubmit={sendEmail} className="space-y-6">
  <div>
    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
      Name
    </label>
    <input
      type="text"
      id="name"
      name="user_name"
      required
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all duration-200"
      placeholder="Your name"
    />
  </div>

  <div>
    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
      Email
    </label>
    <input
      type="email"
      id="email"
      name="user_email"
      required
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all duration-200"
      placeholder="your.email@example.com"
    />
  </div>

  <div>
    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
      Message
    </label>
    <textarea
      id="message"
      name="message"
      required
      rows={5}
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all duration-200 resize-none"
      placeholder="Tell me about your project or just say hello!"
    />
  </div>

  <button
    type="submit"
    value="send"
    className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-200"
  >
    Send Email
  </button>

</form>

          </div>
        </div>
      </div>
      <footer className="mt-16 py-8 bg-gray-100">
        <div className="text-center text-gray-500 text-sm mt-12">
          &copy; {new Date().getFullYear()} Dalcove. All rights reserved.
        </div> 
      </footer>
    </section>
  );
}
