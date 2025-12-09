import React, { useState } from 'react';
import axios from 'axios';

const ContactForm = () => {
  const [formData, setFormData] = useState({ fullName: '', email: '', mobile: '', city: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://fullstack-task-27ck.onrender.com/api/contact', formData);
      alert('Request Sent Successfully!');
      setFormData({ fullName: '', email: '', mobile: '', city: '' });
    } catch (err) {
      alert('Error sending message');
    }
  };

  return (
    <div className="bg-blue-900 p-8 flex justify-center items-center">
      <div className="bg-blue-800 p-6 rounded-lg w-full max-w-md text-white">
        <h2 className="text-2xl font-bold mb-4 text-center">Get a Free Consultation</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} className="w-full p-2 rounded text-black" required />
          <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="w-full p-2 rounded text-black" required />
          <input name="mobile" placeholder="Mobile Number" value={formData.mobile} onChange={handleChange} className="w-full p-2 rounded text-black" required />
          <input name="city" placeholder="Area, City" value={formData.city} onChange={handleChange} className="w-full p-2 rounded text-black" required />
          <button type="submit" className="w-full bg-orange-500 py-2 rounded font-bold hover:bg-orange-600">Get Quick Quote</button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;