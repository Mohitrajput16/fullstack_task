import React, { useState } from 'react';
import axios from 'axios';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = async () => {
    if(!email) return alert("Please enter email");
    try {
      await axios.post('https://fullstack-task-27ck.onrender.com/api/subscribe', { email });
      alert('Subscribed!');
      setEmail('');
    } catch (err) {
      alert('Error subscribing');
    }
  };

  return (
    <div className="bg-gray-800 text-white p-8 text-center">
      <h2 className="text-xl mb-4">Subscribe to our Newsletter</h2>
      <div className="flex justify-center gap-2">
        <input 
          type="email" 
          placeholder="Enter Email Address" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-2 rounded text-black w-64" 
        />
        <button onClick={handleSubscribe} className="bg-white text-black px-6 py-2 rounded hover:bg-gray-200">Subscribe</button>
      </div>
    </div>
  );
};

export default Newsletter;