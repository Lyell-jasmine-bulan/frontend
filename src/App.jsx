import React, { useState } from 'react';

function ProfileForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
  };

  return (
    <div className=" bg-gray-500 from-gray-50 to-indigo-100 flex items-left justify-center p-1 m-10 rounded-lg">
      <div className="min-h-screen max-w-md w-full bg-slate-500 rounded-2xl shadow-xl overflow-hidden">
      <section>  
        <div className="bg-sky-800 from-blue-600 to-purple-600 p-6 text-white text-center">
          <h1 className="text-2xl font-bold text-black">LYELL BULAN</h1>
        </div>

        <br />

      </section>
       
        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            />
          </div>

          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            />
          </div>

         
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            />
          </div>

          
          <button
            type="submit"
            className="w-full bg-gray-500 from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition duration-200 shadow-md"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProfileForm;