import React from 'react';
import { motion } from 'motion/react';
import GenericServicePage from './GenericServicePage';

export default function PetHealthCheckerPage() {
  const sections = [
    {
      title: "Check Your Pet's Symptoms",
      image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80",
      content: (
        <div className="space-y-6">
          <p className="text-gray-600 leading-relaxed">
            Use our Pet Health Checker tool to help you decide if your pet's symptoms require immediate attention or if you should continue to monitor those symptoms at home. To get started, click on the dog or cat to identify which type of pet you have, and then enter your pet's symptom to continue.
          </p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full border border-gray-200 shadow-lg rounded-lg overflow-hidden bg-white mt-8"
          >
            {/* Placeholder for the actual iframe/widget */}
            <div className="flex h-48 bg-primary">
              <div className="flex-1 flex items-center justify-center border-r border-white/20 hover:bg-white/10 cursor-pointer transition-colors">
                <span className="text-white font-bold text-xl uppercase tracking-wider">Dog</span>
              </div>
              <div className="flex-1 flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors bg-secondary/80">
                <span className="text-white font-bold text-xl uppercase tracking-wider">Cat</span>
              </div>
            </div>
            <div className="bg-gray-800 text-white text-center py-3 text-sm font-medium">
              ©2026 Pet Health Checker Powered by LifeLearn
            </div>
          </motion.div>
          
          <p className="text-xs text-gray-400 mt-4 text-center leading-relaxed">
            Note: The Pet Health Checker tool is designed to help you understand the level of urgency associated with seeking veterinary attention for your pet's symptom. It does not provide diagnosis or treatment advice. Please contact us if you're concerned that your pet requires immediate attention.
          </p>
        </div>
      )
    }
  ];

  return (
    <GenericServicePage 
      title="Pet Health Checker" 
      breadcrumb="Pet Health Checker"
      intro="Not sure if your pet's symptoms are an emergency? Use our interactive Pet Health Checker to get guidance on when to seek veterinary care."
      sections={sections}
    />
  );
}
