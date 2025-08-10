import React from 'react';
import { Shield, Github, Linkedin, ShieldCheck, BookOpen, Users, Brain, Lock } from 'lucide-react';

function App() {
  const teamMembers = [
    {
      name: "I RAHUL",
      role: "BACKEND DEVELOPER",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      name: "CH SUJITH",
      role: "BACKEND DEVELOPER",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      name: "K.REVANTH",
      role: "FRONTEND Developer",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      name: "B SAI NARASIMHA TARUN",
      role: "FRONTEND Developer",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      name: "G SONU",
      role: "PROJECT ANALYSIS",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      image: "https://images.unsplash.com/photo-1463453091185-61582044d556?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      name: "K POORNA CHANDAR RAO",
      role: "WEB MAPPING",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      name: "B AKHILESH",
      role: "WEB MAPPING",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      name: "D DHANUNJAY",
      role: "PROJECT ANALYSIS",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
  ];

  const courses = [
    {
      title: "Cybersecurity Fundamentals",
      description: "Learn the basics of cybersecurity and protect digital assets",
      icon: ShieldCheck
    },
    {
      title: "Advanced Penetration Testing",
      description: "Master the art of ethical hacking and security assessment",
      icon: Lock
    },
    {
      title: "AI in Cybersecurity",
      description: "Explore how AI is revolutionizing cybersecurity",
      icon: Brain
    },
    {
      title: "Network Security",
      description: "Understand network protocols and security measures",
      icon: Users
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Shield className="w-10 h-10 text-blue-500 animate-pulse" />
            <span className="text-xl font-bold">CyberSec</span>
          </div>
          
          <h1 className="text-2xl md:text-3xl font-bold text-center bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent animate-text">
            Vignan Institute of Information Technology
          </h1>
          
          <div className="flex items-center space-x-2">
            <img src="https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?ixlib=rb-1.2.1&auto=format&fit=crop&w=50&h=50&q=80" 
                 alt="VIIT Logo" 
                 className="w-10 h-10 rounded-full" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 animate-fade-in">
          Face Morphing Detection System
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Protecting digital identities through advanced AI-powered face morphing detection
        </p>
      </section>

      {/* Cybersecurity Info */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold mb-12 text-center">Cybersecurity Excellence</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg transform hover:scale-105 transition-transform duration-300">
            <h4 className="text-xl font-bold mb-4 text-blue-400">Why Cybersecurity Matters</h4>
            <p className="text-gray-300">
              In today's digital age, cybersecurity is more crucial than ever. With increasing cyber threats
              and sophisticated attacks, protecting digital assets and personal information has become paramount.
              Our institution is committed to developing cutting-edge solutions and training the next generation
              of cybersecurity experts.
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg transform hover:scale-105 transition-transform duration-300">
            <h4 className="text-xl font-bold mb-4 text-purple-400">Our Approach</h4>
            <p className="text-gray-300">
              We combine advanced AI technologies with traditional security measures to create robust
              security solutions. Our face morphing detection system is just one example of how we're
              using cutting-edge technology to enhance security measures and protect digital identities.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold mb-12 text-center">Our Courses</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-colors duration-300">
              <course.icon className="w-12 h-12 text-blue-500 mb-4" />
              <h4 className="text-xl font-bold mb-2">{course.title}</h4>
              <p className="text-gray-300">{course.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold mb-12 text-center">Our Team</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg text-center transform hover:scale-105 transition-transform duration-300">
              <img 
                src={member.image} 
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-blue-500"
              />
              <h4 className="text-xl font-bold mb-2">{member.name}</h4>
              <p className="text-gray-300 mb-4">{member.role}</p>
              <div className="flex justify-center space-x-4">
                <a href={member.github} className="text-gray-300 hover:text-white">
                  <Github className="w-6 h-6" />
                </a>
                <a href={member.linkedin} className="text-gray-300 hover:text-white">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;