import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const Admin = () => {
  // Toggle between views
  const [activeTab, setActiveTab] = useState('projects'); 

  // Form States
  const [projectForm, setProjectForm] = useState({ name: '', description: '', imageUrl: '' });
  const [clientForm, setClientForm] = useState({ name: '', description: '', designation: '', imageUrl: '' });
  
  // Data States (For viewing messages)
  const [contacts, setContacts] = useState([]);
  const [subscribers, setSubscribers] = useState([]);

  // Fetch Data on Load
  useEffect(() => {
    fetchContacts();
    fetchSubscribers();
  }, []);

  const fetchContacts = async () => {
    const res = await axios.get('https://fullstack-task-27ck.onrender.com/api/contact');
    setContacts(res.data);
  };

  const fetchSubscribers = async () => {
    const res = await axios.get('https://fullstack-task-27ck.onrender.com/api/subscribers');
    setSubscribers(res.data);
  };

  // Handlers for Forms
  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    await axios.post('https://fullstack-task-27ck.onrender.com/api/projects', projectForm);
    alert('Project Added!');
    setProjectForm({ name: '', description: '', imageUrl: '' });
  };

  const handleClientSubmit = async (e) => {
    e.preventDefault();
    await axios.post('https://fullstack-task-27ck.onrender.com/api/clients', clientForm);
    alert('Client Added!');
    setClientForm({ name: '', description: '', designation: '', imageUrl: '' });
  };

  return (
    <div>
      <Navbar />
      <div className="p-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>
        
        {/* Admin Navigation Tabs */}
        <div className="flex space-x-4 mb-8 border-b pb-2">
          <button onClick={() => setActiveTab('projects')} className={`font-bold ${activeTab === 'projects' ? 'text-blue-600' : 'text-gray-500'}`}>Add Project</button>
          <button onClick={() => setActiveTab('clients')} className={`font-bold ${activeTab === 'clients' ? 'text-blue-600' : 'text-gray-500'}`}>Add Client</button>
          <button onClick={() => setActiveTab('messages')} className={`font-bold ${activeTab === 'messages' ? 'text-blue-600' : 'text-gray-500'}`}>View Messages</button>
          <button onClick={() => setActiveTab('subscribers')} className={`font-bold ${activeTab === 'subscribers' ? 'text-blue-600' : 'text-gray-500'}`}>View Subscribers</button>
        </div>

        {/* 1. Add Project Section */}
        {activeTab === 'projects' && (
          <form onSubmit={handleProjectSubmit} className="space-y-4 bg-white p-6 rounded shadow max-w-lg">
            <h2 className="text-xl font-bold">Add New Project</h2>
            <input placeholder="Project Name" className="w-full border p-2" value={projectForm.name} onChange={e => setProjectForm({...projectForm, name: e.target.value})} required/>
            <textarea placeholder="Description" className="w-full border p-2" value={projectForm.description} onChange={e => setProjectForm({...projectForm, description: e.target.value})} required/>
            <input placeholder="Image URL (e.g. https://imgur.com/...)" className="w-full border p-2" value={projectForm.imageUrl} onChange={e => setProjectForm({...projectForm, imageUrl: e.target.value})} required/>
            <button className="bg-green-500 text-white px-4 py-2 rounded">Submit Project</button>
          </form>
        )}

        {/* 2. Add Client Section */}
        {activeTab === 'clients' && (
          <form onSubmit={handleClientSubmit} className="space-y-4 bg-white p-6 rounded shadow max-w-lg">
            <h2 className="text-xl font-bold">Add Happy Client</h2>
            <input placeholder="Client Name" className="w-full border p-2" value={clientForm.name} onChange={e => setClientForm({...clientForm, name: e.target.value})} required/>
            <input placeholder="Designation (e.g. CEO)" className="w-full border p-2" value={clientForm.designation} onChange={e => setClientForm({...clientForm, designation: e.target.value})} required/>
            <textarea placeholder="Testimonial" className="w-full border p-2" value={clientForm.description} onChange={e => setClientForm({...clientForm, description: e.target.value})} required/>
            <input placeholder="Image URL" className="w-full border p-2" value={clientForm.imageUrl} onChange={e => setClientForm({...clientForm, imageUrl: e.target.value})} required/>
            <button className="bg-green-500 text-white px-4 py-2 rounded">Submit Client</button>
          </form>
        )}

        {/* 3. View Messages Section */}
        {activeTab === 'messages' && (
          <div className="bg-white rounded shadow overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Mobile</th>
                  <th className="p-3 text-left">City</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map(c => (
                  <tr key={c._id} className="border-t">
                    <td className="p-3">{c.fullName}</td>
                    <td className="p-3">{c.email}</td>
                    <td className="p-3">{c.mobile}</td>
                    <td className="p-3">{c.city}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 4. View Subscribers Section */}
        {activeTab === 'subscribers' && (
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Newsletter Subscribers</h2>
            <ul className="list-disc pl-5">
              {subscribers.map(sub => (
                <li key={sub._id} className="mb-1">{sub.email}</li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </div>
  );
};

export default Admin;