import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye, ArrowRight, Star, Heart } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [likedProjects, setLikedProjects] = useState<number[]>([]);

  const toggleLike = (projectId: number) => {
    setLikedProjects(prev => 
      prev.includes(projectId) 
        ? prev.filter(id => id !== projectId)
        : [...prev, projectId]
    );
  };

  const projects = [
    {
      id: 1,
      title: 'EcoTrack Mobile App',
      category: 'Mobile App',
      description: 'A sustainability tracking app that helps users monitor their carbon footprint and make eco-friendly choices.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['iOS', 'Android', 'UX Research', 'Design System'],
      year: '2024',
      challenge: 'Users lacked awareness of their environmental impact and needed motivation to adopt sustainable habits.',
      solution: 'Created an engaging gamification system with personalized insights and community challenges.',
      results: '78% increase in user engagement, 4.8 App Store rating',
      link: '#',
      github: '#',
      featured: true
    },
    {
      id: 2,
      title: 'FinanceFlow Dashboard',
      category: 'Web App',
      description: 'A comprehensive financial management platform for small businesses with advanced analytics and reporting.',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Web Design', 'Data Visualization', 'SaaS', 'B2B'],
      year: '2024',
      challenge: 'Small business owners needed a simple yet powerful tool to manage their finances and understand key metrics.',
      solution: 'Designed an intuitive dashboard with smart data visualization and automated insights.',
      results: '45% reduction in time spent on financial reporting',
      link: '#',
      github: '#',
      featured: false
    },
    {
      id: 3,
      title: 'MedConnect Telemedicine',
      category: 'Healthcare',
      description: 'A telemedicine platform connecting patients with healthcare providers through secure video consultations.',
      image: 'https://images.pexels.com/photos/4386464/pexels-photo-4386464.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Healthcare', 'Video Calling', 'HIPAA Compliant', 'Accessibility'],
      year: '2023',
      challenge: 'Need for accessible healthcare during the pandemic while maintaining privacy and security standards.',
      solution: 'Developed a user-friendly interface prioritizing accessibility and compliance with healthcare regulations.',
      results: '200% increase in patient consultations, 95% user satisfaction',
      link: '#',
      github: '#',
      featured: true
    },
    {
      id: 4,
      title: 'EduLearn Platform',
      category: 'EdTech',
      description: 'An interactive learning platform for K-12 students with personalized learning paths and progress tracking.',
      image: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Education', 'Gamification', 'Responsive', 'Analytics'],
      year: '2023',
      challenge: 'Students needed an engaging platform that adapts to different learning styles and paces.',
      solution: 'Created an adaptive learning system with gamified elements and comprehensive progress tracking.',
      results: '60% improvement in learning retention, 89% teacher satisfaction',
      link: '#',
      github: '#',
      featured: false
    },
    {
      id: 5,
      title: 'RetailPro E-commerce',
      category: 'E-commerce',
      description: 'A modern e-commerce platform with AI-powered recommendations and seamless checkout experience.',
      image: 'https://images.pexels.com/photos/3205735/pexels-photo-3205735.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['E-commerce', 'AI', 'Mobile-First', 'Conversion Optimization'],
      year: '2023',
      challenge: 'High cart abandonment rates and poor mobile experience affecting conversion rates.',
      solution: 'Redesigned the entire user journey with focus on mobile-first design and streamlined checkout.',
      results: '35% increase in conversion rate, 50% reduction in cart abandonment',
      link: '#',
      github: '#',
      featured: false
    },
    {
      id: 6,
      title: 'WorkSpace Collaboration',
      category: 'Productivity',
      description: 'A team collaboration tool that combines project management, communication, and file sharing in one platform.',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Collaboration', 'Project Management', 'Real-time', 'Integration'],
      year: '2022',
      challenge: 'Teams were using multiple disconnected tools, leading to inefficiency and communication gaps.',
      solution: 'Designed an all-in-one platform with intuitive navigation and seamless tool integration.',
      results: '40% improvement in team productivity, 25% reduction in meeting time',
      link: '#',
      github: '#',
      featured: true
    }
  ];

  const categories = ['All', 'Mobile App', 'Web App', 'Healthcare', 'EdTech', 'E-commerce', 'Productivity'];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-dark-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-display font-bold mb-6"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Featured <span className="text-primary-400">Projects</span>
          </motion.h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A collection of my most impactful design work across various industries
          </p>
        </motion.div>

        {/* Enhanced Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveFilter(category)}
              whileHover={{ 
                scale: 1.05,
                y: -2
              }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-6 py-3 rounded-full font-medium transition-all duration-300 overflow-hidden ${
                activeFilter === category
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-dark-300 text-gray-300 hover:bg-dark-200 hover:text-white'
              }`}
            >
              {activeFilter === category && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-primary-500 rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Enhanced Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-dark-300 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group relative"
            >
              {/* Featured badge */}
              {project.featured && (
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="absolute top-4 left-4 z-20 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"
                >
                  <Star size={12} fill="currentColor" />
                  Featured
                </motion.div>
              )}

              {/* Like button */}
              <motion.button
                onClick={() => toggleLike(project.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 z-20 p-2 bg-dark-500/80 backdrop-blur-sm rounded-full transition-colors duration-200"
              >
                <motion.div
                  animate={likedProjects.includes(project.id) ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <Heart 
                    size={16} 
                    className={`transition-colors duration-200 ${
                      likedProjects.includes(project.id) 
                        ? 'text-red-500 fill-current' 
                        : 'text-gray-400 hover:text-red-400'
                    }`}
                  />
                </motion.div>
              </motion.button>

              <div className="relative overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-dark-500/80 via-transparent to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute top-4 right-16 bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {project.year}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <motion.span 
                    className="text-primary-400 text-sm font-medium uppercase tracking-wide"
                    whileHover={{ scale: 1.05 }}
                  >
                    {project.category}
                  </motion.span>
                  <div className="flex gap-2">
                    <motion.a
                      href={project.link}
                      whileHover={{ 
                        scale: 1.1,
                        rotate: 5
                      }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-dark-200 rounded-lg hover:bg-primary-500 transition-colors duration-200 group"
                    >
                      <ExternalLink size={16} className="text-gray-400 group-hover:text-white transition-colors duration-200" />
                    </motion.a>
                    <motion.a
                      href={project.github}
                      whileHover={{ 
                        scale: 1.1,
                        rotate: -5
                      }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-dark-200 rounded-lg hover:bg-primary-500 transition-colors duration-200 group"
                    >
                      <Eye size={16} className="text-gray-400 group-hover:text-white transition-colors duration-200" />
                    </motion.a>
                  </div>
                </div>
                
                <motion.h3 
                  className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors duration-200"
                  whileHover={{ x: 5 }}
                >
                  {project.title}
                </motion.h3>
                
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: tagIndex * 0.1 }}
                      whileHover={{ 
                        scale: 1.05,
                        backgroundColor: "rgba(139, 92, 246, 0.2)"
                      }}
                      className="px-3 py-1 bg-dark-200 text-gray-300 rounded-full text-xs font-medium cursor-pointer transition-colors duration-200"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                <div className="space-y-3 text-sm mb-4">
                  <motion.div whileHover={{ x: 5 }}>
                    <span className="text-primary-400 font-medium">Challenge: </span>
                    <span className="text-gray-400">{project.challenge}</span>
                  </motion.div>
                  <motion.div whileHover={{ x: 5 }}>
                    <span className="text-primary-400 font-medium">Solution: </span>
                    <span className="text-gray-400">{project.solution}</span>
                  </motion.div>
                  <motion.div whileHover={{ x: 5 }}>
                    <span className="text-primary-400 font-medium">Results: </span>
                    <span className="text-gray-400">{project.results}</span>
                  </motion.div>
                </div>

                <motion.button
                  whileHover={{ 
                    x: 5,
                    scale: 1.02
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors duration-200"
                >
                  View Case Study
                  <motion.div
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight size={16} />
                  </motion.div>
                </motion.button>
              </div>

              {/* Hover overlay effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(139, 92, 246, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 bg-transparent border-2 border-primary-500 text-primary-400 rounded-lg font-semibold hover:bg-primary-500 hover:text-white transition-all duration-300 overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-primary-500"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10 flex items-center gap-2">
              View All Projects
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <ArrowRight size={16} />
              </motion.div>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;