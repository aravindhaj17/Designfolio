import React from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Monitor, 
  Smartphone, 
  Users, 
  BarChart3, 
  Layers,
  Figma,
  Zap,
  Award,
  TrendingUp
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Design Tools',
      icon: Palette,
      skills: [
        { name: 'Figma', level: 95 },
        { name: 'Adobe Creative Suite', level: 90 },
        { name: 'Sketch', level: 85 },
        { name: 'Principle', level: 80 }
      ]
    },
    {
      title: 'UX Research',
      icon: Users,
      skills: [
        { name: 'User Interviews', level: 92 },
        { name: 'Usability Testing', level: 88 },
        { name: 'Journey Mapping', level: 85 },
        { name: 'Persona Development', level: 90 }
      ]
    },
    {
      title: 'Technical Skills',
      icon: Monitor,
      skills: [
        { name: 'HTML/CSS', level: 85 },
        { name: 'JavaScript', level: 75 },
        { name: 'Design Systems', level: 95 },
        { name: 'Responsive Design', level: 92 }
      ]
    },
    {
      title: 'Analytics',
      icon: BarChart3,
      skills: [
        { name: 'Google Analytics', level: 80 },
        { name: 'Hotjar', level: 85 },
        { name: 'A/B Testing', level: 88 },
        { name: 'User Metrics', level: 82 }
      ]
    }
  ];

  const specializations = [
    {
      icon: Smartphone,
      title: 'Mobile Design',
      description: 'iOS & Android app design with focus on native patterns',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Monitor,
      title: 'Web Design',
      description: 'Responsive web applications and landing pages',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Layers,
      title: 'Design Systems',
      description: 'Scalable design systems and component libraries',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Zap,
      title: 'Prototyping',
      description: 'Interactive prototypes and micro-interactions',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const achievements = [
    { icon: Award, label: 'Awards Won', value: '12+' },
    { icon: TrendingUp, label: 'Success Rate', value: '98%' },
    { icon: Users, label: 'Happy Clients', value: '50+' },
    { icon: Zap, label: 'Projects Done', value: '100+' }
  ];

  return (
    <section id="skills" className="py-20 bg-dark-500 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-40 h-40 bg-primary-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-primary-400 rounded-full blur-3xl" />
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
            Skills & <span className="text-primary-400">Expertise</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            A comprehensive toolkit for creating exceptional digital experiences
          </motion.p>
        </motion.div>

        {/* Enhanced Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                y: -5,
                boxShadow: "0 20px 40px rgba(139, 92, 246, 0.2)"
              }}
              className="bg-dark-300 rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <motion.div 
                className="bg-primary-500/20 rounded-full p-3 w-fit mx-auto mb-4"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <achievement.icon className="text-primary-400 group-hover:text-primary-300 transition-colors duration-200" size={24} />
              </motion.div>
              <motion.div 
                className="text-2xl font-bold text-white mb-1"
                whileHover={{ scale: 1.1 }}
              >
                {achievement.value}
              </motion.div>
              <div className="text-gray-400 text-sm">{achievement.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Specializations */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {specializations.map((spec, index) => (
            <motion.div
              key={spec.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                rotateY: 5
              }}
              className="bg-dark-300 rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
            >
              {/* Gradient overlay */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${spec.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
              />
              
              <motion.div 
                className="bg-primary-500/20 rounded-full p-4 w-fit mx-auto mb-4 relative z-10"
                whileHover={{ 
                  rotate: [0, -10, 10, 0],
                  scale: 1.1
                }}
                transition={{ duration: 0.5 }}
              >
                <spec.icon className="text-primary-400 group-hover:text-primary-300 transition-colors duration-200" size={32} />
              </motion.div>
              <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-primary-300 transition-colors duration-200 relative z-10">
                {spec.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-200 relative z-10">
                {spec.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Skill Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.3)"
              }}
              className="bg-dark-300 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <motion.div 
                  className="bg-primary-500/20 rounded-lg p-3 mr-4"
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.1
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <category.icon className="text-primary-400" size={24} />
                </motion.div>
                <motion.h3 
                  className="text-2xl font-bold text-white"
                  whileHover={{ x: 5 }}
                >
                  {category.title}
                </motion.h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div 
                    key={skill.name} 
                    className="space-y-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: skillIndex * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <motion.span 
                        className="text-primary-400 font-semibold"
                        whileHover={{ scale: 1.1 }}
                      >
                        {skill.level}%
                      </motion.span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ 
                          duration: 1.5, 
                          delay: skillIndex * 0.1,
                          ease: "easeOut"
                        }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-primary-500 to-primary-400 h-2 rounded-full relative"
                        whileHover={{ 
                          boxShadow: "0 0 20px rgba(139, 92, 246, 0.6)"
                        }}
                      >
                        {/* Animated shine effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          animate={{ x: ["-100%", "100%"] }}
                          transition={{ 
                            duration: 2, 
                            repeat: Infinity, 
                            repeatDelay: 3,
                            ease: "linear"
                          }}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;