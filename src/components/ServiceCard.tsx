import React from 'react';
import { motion } from 'framer-motion';
import { Video as LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  service: {
    icon: LucideIcon;
    title: string;
    description: string;
  };
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const { icon: Icon, title, description } = service;

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      whileHover={{ 
        y: -15, 
        scale: 1.05,
        rotateX: 5,
        rotateY: 5,
        boxShadow: '0 25px 50px rgba(139, 92, 246, 0.3)',
      }}
      viewport={{ once: true }}
      className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 overflow-hidden"
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Enhanced 3D Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-violet-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Floating particles on hover */}
      <motion.div
        className="absolute top-2 right-2 w-2 h-2 bg-purple-400/40 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-4 left-4 w-1 h-1 bg-violet-400/60 rounded-full"
        animate={{
          y: [0, -10, 0],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
      
      <div className="relative z-10">
        <motion.div 
          className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl flex items-center justify-center mb-6 transition-all duration-500"
          whileHover={{
            scale: 1.2,
            rotate: 360,
            boxShadow: '0 10px 30px rgba(139, 92, 246, 0.5)',
          }}
          transition={{ duration: 0.6 }}
        >
          <Icon className="w-8 h-8 text-white" />
        </motion.div>
        
        <motion.h3 
          className="text-xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors duration-500"
          whileHover={{
            textShadow: '0 0 10px rgba(139, 92, 246, 0.8)',
          }}
        >
          {title}
        </motion.h3>
        
        <p className="text-gray-400 leading-relaxed">
          {description}
        </p>
      </div>
      
      {/* Enhanced 3D effect shadow */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-violet-600/5 rounded-2xl -z-10"
        initial={{ y: 4, opacity: 0.5 }}
        whileHover={{ y: 8, opacity: 0.8 }}
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  );
};

export default ServiceCard;