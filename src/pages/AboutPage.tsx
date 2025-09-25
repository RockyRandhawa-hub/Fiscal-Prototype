import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Users, Zap, Target, TrendingUp } from 'lucide-react';

const AboutPage = () => {
  const features = [
    {
      icon: Shield,
      title: 'Trust & Security',
      description: 'Your financial data and investments are protected with bank-grade security measures.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Award-winning financial advisory services with a proven track record of success.',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Seasoned financial professionals with decades of combined experience.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Cutting-edge fintech solutions and advanced analytical tools for better outcomes.',
    },
  ];

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '$2.5B+', label: 'Assets Managed' },
    { number: '15+', label: 'Years Experience' },
    { number: '98%', label: 'Success Rate' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8 },
    },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      variants={containerVariants}
      className="pt-20 pb-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div variants={itemVariants} className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About FiscalWings
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We are a strategic financial partner for startups and growing businesses, providing Virtual CFO 
            services, accounting & tax consultancy, financial planning, payroll, and compliance support. Our 
            mission is to empower clients with clarity, control, and confidence to scale effectively.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-purple-500/20 to-violet-600/20 backdrop-blur-lg border border-white/10 rounded-3xl p-12 mb-20 text-center"
        >
          <Target className="w-16 h-16 text-purple-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            To go beyond numbers and fuel growth with sharp insights and tailored strategies. We help businesses 
            turn financial complexity into opportunity, streamline operations, and achieve lasting success through 
            innovative financial solutions and expert guidance.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div variants={itemVariants} className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="text-center bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6"
              >
                <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Us */}
        <motion.div variants={itemVariants} className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Our Services */}
        <motion.div variants={itemVariants} className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Our Core Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Income Tax Planning & Return Filing',
              'GST Registration & Return Filing',
              'Financial Planning & Virtual CFO Services',
              'Book-Keeping & Accounting',
              'Startup Consultancy',
              'Incorporation & Compliances',
            ].map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 text-center"
              >
                <TrendingUp className="w-8 h-8 text-purple-400 mx-auto mb-4" />
                <p className="text-white font-medium">{service}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          variants={itemVariants}
          className="text-center bg-gradient-to-r from-purple-500/10 to-violet-600/10 backdrop-blur-lg border border-white/10 rounded-3xl p-12"
        >
          <h3 className="text-3xl font-bold text-white mb-6">Ready to Get Started?</h3>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how FiscalWings can help transform your financial operations and accelerate your growth.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="text-gray-300">
              <span className="font-semibold">Phone:</span> +91 94245 46933
            </div>
            <div className="text-gray-300">
              <span className="font-semibold">Email:</span> fiscalwings@gmail.com
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AboutPage;