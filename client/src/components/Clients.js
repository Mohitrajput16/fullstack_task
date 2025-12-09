import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Clients = () => {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    axios.get('https://fullstack-task-27ck.onrender.com/api/clients')
      .then(res => setClients(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-8 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-6">Happy Clients</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {clients.map((client) => (
          <div key={client._id} className="bg-white p-6 rounded-lg shadow-md text-center">
            <img src={client.imageUrl} alt={client.name} className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"/>
            <p className="text-gray-600 italic mb-4">"{client.description}"</p>
            <h4 className="font-bold text-lg">{client.name}</h4>
            <p className="text-blue-500 text-sm">{client.designation}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Clients;