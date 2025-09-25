import React from 'react';
import { motion } from 'framer-motion';

const Enhanced3DElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating Geometric Shapes */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-purple-500/20 to-violet-600/20 rounded-full"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          filter: 'blur(1px)',
          boxShadow: '0 0 40px rgba(139, 92, 246, 0.3)',
        }}
      />

      <motion.div
        className="absolute top-1/3 right-20 w-16 h-16 border-2 border-purple-400/30 rounded-lg"
        animate={{
          rotate: [0, -180, -360],
          scale: [1, 1.3, 1],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          transformStyle: 'preserve-3d',
          boxShadow: '0 0 30px rgba(168, 85, 247, 0.2)',
        }}
      />

      <motion.div
        className="absolute bottom-1/4 left-1/4 w-12 h-12 bg-gradient-to-r from-violet-500/15 to-purple-600/15 transform rotate-45"
        animate={{
          y: [0, -40, 0],
          rotate: [45, 225, 405],
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          filter: 'blur(0.5px)',
          boxShadow: '0 0 25px rgba(196, 132, 252, 0.25)',
        }}
      />

      {/* Animated Grid Pattern */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '50px 50px'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Floating Particles */}
      {Array.from({ length: 15 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-purple-400/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 8 + 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Large Background Orbs */}
      <motion.div
        className="absolute top-1/4 right-1/3 w-96 h-96 bg-gradient-to-r from-purple-500/5 to-violet-600/5 rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          filter: 'blur(40px)',
        }}
      />

      <motion.div
        className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gradient-to-r from-violet-500/5 to-purple-600/5 rounded-full"
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          filter: 'blur(35px)',
        }}
      />

      {/* 3D Cube Animation */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
          rotateZ: [0, 180],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          className="w-8 h-8 border border-purple-400/20 bg-purple-500/5"
          style={{
            transform: 'rotateX(45deg) rotateY(45deg)',
            boxShadow: '0 0 20px rgba(139, 92, 246, 0.1)',
          }}
        />
      </motion.div>

      {/* Spiral Animation */}
      <motion.div
        className="absolute top-3/4 right-1/4"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {Array.from({ length: 8 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-purple-400/20 rounded-full"
            style={{
              transform: `rotate(${i * 45}deg) translateX(${20 + i * 5}px)`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* Morphing Shapes */}
      <motion.div
        className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-purple-500/10 to-violet-600/10"
        animate={{
          borderRadius: ['0%', '50%', '25%', '0%'],
          rotate: [0, 90, 180, 270, 360],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          filter: 'blur(2px)',
          boxShadow: '0 0 30px rgba(168, 85, 247, 0.15)',
        }}
      />

      {/* Pulsing Rings */}
      <motion.div className="absolute top-1/4 left-1/3">
        {Array.from({ length: 3 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute border border-purple-400/20 rounded-full"
            style={{
              width: `${(i + 1) * 40}px`,
              height: `${(i + 1) * 40}px`,
              left: `${-((i + 1) * 20)}px`,
              top: `${-((i + 1) * 20)}px`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 0.1, 0.5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default Enhanced3DElements;