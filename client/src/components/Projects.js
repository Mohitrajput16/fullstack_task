import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // Replace URL with your backend URL later
    axios.get('https://fullstack-task-27ck.onrender.com/api/projects')
      .then(res => setProjects(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-8 bg-white">
      <h2 className="text-3xl font-bold text-center mb-6">Our Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project._id} className="border rounded-lg overflow-hidden shadow-lg">
            <img src={project.imageUrl} alt={project.name} className="w-full h-48 object-cover"/>
            <div className="p-4">
              <h3 className="font-bold text-xl">{project.name}</h3>
              <p className="text-gray-600 mt-2">{project.description}</p>
              <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded cursor-not-allowed opacity-70">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;