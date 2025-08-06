import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Target, Lightbulb, ArrowRight, Download } from 'lucide-react';

const About = () => {
  const achievements = [
    {
      icon: Award,
      title: 'Design Excellence',
      description: 'Award-winning designs recognized by industry leaders',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Users,
      title: 'User-Centered',
      description: 'Over 1M+ users impacted through thoughtful design',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Target,
      title: 'Results Driven',
      description: '40% average increase in user engagement',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Pioneering new design patterns and methodologies',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20 bg-dark-400 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-10 w-32 h-32 bg-primary-500 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-primary-400 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            About <span className="text-primary-400">Me</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Passionate about creating meaningful digital experiences that solve real problems
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="bg-dark-300 rounded-2xl p-8 shadow-xl relative overflow-hidden"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.3)"
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Gradient overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
              />
              
              <motion.h3 
                className="text-2xl font-bold mb-6 text-primary-400 relative z-10"
                whileHover={{ x: 5 }}
              >
                My Journey
              </motion.h3>
              
              <div className="space-y-6 relative z-10">
                <motion.p 
                  className="text-gray-300 leading-relaxed"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  With over 5 years of experience in UI/UX design, I've had the privilege of working 
                  with startups, agencies, and Fortune 500 companies. My approach combines strategic 
                  thinking with creative problem-solving to deliver designs that not only look beautiful 
                  but also drive business results.
                </motion.p>
                
                <motion.p 
                  className="text-gray-300 leading-relaxed"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  I specialize in user research, interaction design, and design systems. My work spans 
                  across mobile applications, web platforms, and emerging technologies. I believe that 
                  great design happens at the intersection of user needs, business goals, and 
                  technological possibilities.
                </motion.p>
                
                <motion.p 
                  className="text-gray-300 leading-relaxed"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  When I'm not designing, you can find me mentoring junior designers, speaking at 
                  design conferences, or exploring the latest design trends and technologies.
                </motion.p>
              </div>

              {/* Call to action buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8 relative z-10">
                <motion.button
                  onClick={scrollToProjects}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 10px 30px rgba(139, 92, 246, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="group flex items-center justify-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-all duration-200"
                >
                  View My Work
                  <motion.div
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight size={16} />
                  </motion.div>
                </motion.button>
                
                <motion.button
                  whileHover={{ 
                    scale: 1.05,
                    borderColor: "rgb(139, 92, 246)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-600 text-gray-300 rounded-lg font-medium hover:border-primary-500 hover:text-primary-400 transition-all duration-200"
                >
                  <motion.div
                    whileHover={{ rotate: 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Download size={16} />
                  </motion.div>
                  Download CV
                </motion.button>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -5,
                  rotateY: 5
                }}
                className="bg-dark-300 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden cursor-pointer"
              >
                {/* Gradient overlay */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                />
                
                <motion.div 
                  className="bg-primary-500/20 rounded-lg p-3 w-fit mb-4 relative z-10"
                  whileHover={{ 
                    rotate: [0, -10, 10, 0],
                    scale: 1.1
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <achievement.icon className="text-primary-400 group-hover:text-primary-300 transition-colors duration-200" size={24} />
                </motion.div>
                
                <motion.h4 
                  className="text-lg font-semibold mb-2 text-white group-hover:text-primary-300 transition-colors duration-200 relative z-10"
                  whileHover={{ x: 5 }}
                >
                  {achievement.title}
                </motion.h4>
                
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-200 relative z-10">
                  {achievement.description}
                </p>

                {/* Hover effect particles */}
                <motion.div
                  className="absolute top-2 right-2 w-2 h-2 bg-primary-400 rounded-full opacity-0 group-hover:opacity-100"
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;