import React from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const ChartsPage = () => {
  const lineData = [
    { month: 'Jan', revenue: 65000, profit: 28000 },
    { month: 'Feb', revenue: 72000, profit: 31000 },
    { month: 'Mar', revenue: 68000, profit: 29000 },
    { month: 'Apr', revenue: 85000, profit: 42000 },
    { month: 'May', revenue: 91000, profit: 45000 },
    { month: 'Jun', revenue: 88000, profit: 48000 },
  ];

  const barData = [
    { quarter: 'Q1', investments: 250000, returns: 285000 },
    { quarter: 'Q2', investments: 320000, returns: 368000 },
    { quarter: 'Q3', investments: 280000, returns: 324000 },
    { quarter: 'Q4', investments: 410000, returns: 492000 },
  ];

  const pieData = [
    { name: 'Stocks', value: 35, color: '#8B5CF6' },
    { name: 'Bonds', value: 25, color: '#A855F7' },
    { name: 'Real Estate', value: 20, color: '#C084FC' },
    { name: 'Commodities', value: 12, color: '#DDD6FE' },
    { name: 'Cash', value: 8, color: '#F3F4F6' },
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
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Financial Analytics Dashboard
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real-time insights and data visualization to help you make informed financial decisions
          </p>
        </motion.div>

        <div className="space-y-12">
          {/* Revenue & Profit Trends */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Revenue & Profit Trends</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F9FAFB',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#8B5CF6"
                    strokeWidth={3}
                    dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="profit"
                    stroke="#A855F7"
                    strokeWidth={3}
                    dot={{ fill: '#A855F7', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Investment Performance */}
            <motion.div
              variants={itemVariants}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Investment Performance</h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="quarter" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#F9FAFB',
                      }}
                    />
                    <Legend />
                    <Bar dataKey="investments" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="returns" fill="#A855F7" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Portfolio Allocation */}
            <motion.div
              variants={itemVariants}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Portfolio Allocation</h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#F9FAFB',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>

          {/* Key Metrics */}
          <motion.div variants={itemVariants}>
            <h2 className="text-2xl font-bold text-white mb-6">Key Performance Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Assets', value: '$2.4M', change: '+12.5%', positive: true },
                { label: 'Annual Return', value: '18.7%', change: '+3.2%', positive: true },
                { label: 'Risk Score', value: '6.2/10', change: '-0.8', positive: true },
                { label: 'Diversification', value: '85%', change: '+5%', positive: true },
              ].map((metric, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6"
                >
                  <p className="text-gray-400 text-sm mb-2">{metric.label}</p>
                  <p className="text-2xl font-bold text-white mb-1">{metric.value}</p>
                  <p
                    className={`text-sm ${
                      metric.positive ? 'text-green-400' : 'text-red-400'
                    }`}
                  >
                    {metric.change}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ChartsPage;