// src/components/Process.jsx
import React from 'react';
import { motion } from 'framer-motion';

const processSteps = [
  {
    number: 1,
    title: 'Discover',
    description: 'Understanding your needs and goals.',
  },
  {
    number: 2,
    title: 'Design',
    description: 'Creating designs that resonate with your audience.',
  },
  {
    number: 3,
    title: 'Develop',
    description: 'Building scalable and robust solutions.',
  },
  {
    number: 4,
    title: 'Deliver',
    description: 'Ensuring timely delivery and support.',
  },
];

const ProcessStep = ({ number, title, description }) => {
  return (
    <div className="flex flex-col items-center p-6 bg-white shadow-md rounded-lg">
      <motion.div
        className="w-12 h-12 flex items-center justify-center bg-blue-500 text-white rounded-full mb-4 cursor-pointer"
        whileHover={{
          scale: 1.2,
          rotate: 360,
          transition: { type: 'spring', stiffness: 300 },
        }}
      >
        {number}
      </motion.div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 text-center">{description}</p>
    </div>
  );
};

const Process = () => {
  return (
    <section className="py-12 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Our Process</h2>
        <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
          {processSteps.map((step) => (
            <ProcessStep
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
