
import React from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaUserTie, FaStore, FaChalkboardTeacher, FaLightbulb } from 'react-icons/fa';

const TrustedBySection = () => {
  // Trusted groups with React Icons
  const trustedGroups = [
    {
      id: 1,
      name: 'Students',
      icon: <FaGraduationCap className="text-4xl text-gray-700" />,
      description: 'University Students'
    },
    {
      id: 2,
      name: 'Professionals',
      icon: <FaUserTie className="text-4xl text-blue-600" />,
      description: 'Industry Experts'
    },
    {
      id: 3,
      name: 'Sellers',
      icon: <FaStore className="text-4xl text-green-600" />,
      description: 'Verified Merchants'
    },
    {
      id: 4,
      name: 'Educators',
      icon: <FaChalkboardTeacher className="text-4xl text-purple-600" />,
      description: 'Teachers & Professors'
    },
    {
      id: 5,
      name: 'Entrepreneurs',
      icon: <FaLightbulb className="text-4xl text-yellow-500" />,
      description: 'Startup Founders'
    }
  ];

  return (
    <section className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">Trusted By</h2>
          <div className="w-20 h-1 bg-green-500 mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Join thousands of satisfied users who rely on our platform daily
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {trustedGroups.map((group) => (
            <Link 
              to="/" 
              key={group.id} 
              className="group flex flex-col items-center p-6 hover:bg-white hover:shadow-lg rounded-lg transition-all duration-300"
            >
              <div className="mb-4 p-4 bg-gray-100 rounded-full group-hover:bg-green-50 transition-colors">
                {group.icon}
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-1">{group.name}</h3>
              <p className="text-sm text-gray-500 text-center">{group.description}</p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link 
            to="/testimonials" 
            className="inline-flex items-center text-green-600 hover:text-green-700 font-medium transition-colors"
          >
            Read success stories
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;