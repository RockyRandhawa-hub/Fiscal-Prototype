import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, TrendingUp, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import FloatingElements from '../components/FloatingElements';
import ServiceCard from '../components/ServiceCard';
import ParallaxSection from '../components/ParallaxSection';

const HomePage = () => {
  const services = [
    {
      icon: TrendingUp,
      title: 'Investment Strategy',
      description: 'Strategic financial planning and investment advisory services for optimal growth.',
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Comprehensive risk assessment and mitigation strategies for your portfolio.',
    },
    {
      icon: Users,
      title: 'Wealth Management',
      description: 'Personalized wealth management solutions for high-net-worth individuals.',
    },
    {
      icon: Zap,
      title: 'Financial Innovation',
      description: 'Cutting-edge fintech solutions and digital transformation services.',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative overflow-hidden"
    >
      
      {/* Hero Section */}
      <ParallaxSection speed={0.3}>
        <section className="relative min-h-screen flex items-center justify-center pt-16">
          <div className="absolute inset-0">
            {/* 3D Hero Background Elements */}
            <motion.div
              className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-purple-500/10 to-violet-600/10 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                filter: 'blur(40px)',
                transform: 'translateZ(0)',
              }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 w-48 h-48 border-2 border-purple-400/20 rounded-lg"
              animate={{
                rotate: [0, -360],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                transformStyle: 'preserve-3d',
                boxShadow: '0 0 50px rgba(139, 92, 246, 0.2)',
              }}
            />
          </div>
          
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-8"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
              animate={{
                textShadow: [
                  '0 0 20px rgba(139, 92, 246, 0.5)',
                  '0 0 40px rgba(168, 85, 247, 0.8)',
                  '0 0 20px rgba(139, 92, 246, 0.5)',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Strategic Minds For{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-600">
                Stronger Business
              </span>
            </motion.h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Build your business now with us. Transform your financial future with innovative solutions
              and expert guidance from FiscalWings Advisory Services.
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link to="/about">
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 20px 40px rgba(139, 92, 246, 0.4)',
                  y: -5,
                }}
                whileTap={{ scale: 0.95 }}
                className="group bg-gradient-to-r from-purple-500 to-violet-600 text-white px-8 py-4 rounded-full font-semibold flex items-center space-x-2 shadow-lg transition-all duration-300"
                style={{
                  boxShadow: '0 10px 30px rgba(139, 92, 246, 0.3)',
                }}
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link to="/charts">
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 20px 40px rgba(139, 92, 246, 0.2)',
                  y: -5,
                }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-purple-500 text-purple-400 px-8 py-4 rounded-full font-semibold hover:bg-purple-500 hover:text-white transition-all duration-300"
              >
                View Analytics
              </motion.button>
            </Link>
          </motion.div>
        </div>
        </section>
      </ParallaxSection>

      {/* Services Section */}
      <ParallaxSection speed={0.2}>
        <section className="relative py-20 bg-black/20 backdrop-blur-sm">
          {/* 3D Background for Services */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-purple-500/15 to-violet-600/15 rounded-full"
              animate={{
                y: [0, -50, 0],
                scale: [1, 1.4, 1],
                rotate: [0, 360],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                filter: 'blur(20px)',
              }}
            />
          </div>
          
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              whileInView={{
                textShadow: [
                  '0 0 10px rgba(139, 92, 246, 0.3)',
                  '0 0 20px rgba(168, 85, 247, 0.6)',
                  '0 0 10px rgba(139, 92, 246, 0.3)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              viewport={{ once: true }}
            >
              Our Core Services
            </motion.h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive financial solutions designed to elevate your business and secure your future
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>
        </div>
        </section>
      </ParallaxSection>

      {/* CTA Section */}
      <ParallaxSection speed={0.1}>
        <section className="relative py-20">
          {/* Enhanced 3D CTA Background */}
          <div className="absolute inset-0">
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/5 to-violet-600/5 rounded-full"
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                filter: 'blur(60px)',
              }}
            />
          </div>
          
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-purple-500/20 to-violet-600/20 backdrop-blur-lg border border-white/10 rounded-3xl p-12 relative overflow-hidden"
            whileHover={{
              scale: 1.02,
              boxShadow: '0 25px 50px rgba(139, 92, 246, 0.2)',
            }}
          >
            {/* Inner 3D Elements */}
            <motion.div
              className="absolute top-4 right-4 w-8 h-8 border border-purple-400/30 rounded-lg"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <motion.div
              className="absolute bottom-4 left-4 w-6 h-6 bg-purple-400/20 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Financial Future?
            </h3>
            <p className="text-lg text-gray-300 mb-8">
              Join thousands of businesses who trust FiscalWings for their financial success
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 20px 40px rgba(139, 92, 246, 0.4)',
                  y: -3,
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-10 py-4 rounded-full font-semibold text-lg shadow-lg transition-all duration-300"
                style={{
                  boxShadow: '0 10px 30px rgba(139, 92, 246, 0.3)',
                }}
              >
                Contact Us Today
              </motion.button>
            </Link>
          </motion.div>
        </div>
        </section>
      </ParallaxSection>
    </motion.div>
  );
};

export default HomePage;