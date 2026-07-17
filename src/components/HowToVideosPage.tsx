import React from 'react';
import GenericServicePage from './GenericServicePage';
import { Play } from 'lucide-react';

export default function HowToVideosPage() {
  const sections = [
    {
      title: "HELPFUL TIPS FOR CATS",
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80",
      content: (
        <div className="space-y-4">
          <p>
            Learn essential tips and tricks for keeping your feline friend happy and healthy. Our videos cover everything from grooming to behavioral training.
          </p>
          <ul className="space-y-3 mt-6">
            {["How to trim your cat's nails", "Brushing your cat's teeth", "Administering liquid medication", "How to pill a cat"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700 hover:text-secondary cursor-pointer transition-colors group">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <Play className="w-4 h-4 text-primary group-hover:text-secondary" />
                </div>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    },
    {
      title: "HELPFUL TIPS FOR DOGS",
      image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80",
      content: (
        <div className="space-y-4">
          <p>
            Discover practical advice for dog owners. These short videos demonstrate proper techniques for routine care and medication administration.
          </p>
          <ul className="space-y-3 mt-6">
            {["How to clean your dog's ears", "Brushing your dog's teeth", "Administering eye drops", "How to pill a dog"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700 hover:text-secondary cursor-pointer transition-colors group">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <Play className="w-4 h-4 text-primary group-hover:text-secondary" />
                </div>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    }
  ];

  return (
    <GenericServicePage 
      title="How-To Videos" 
      breadcrumb="How-To Videos"
      intro="A series of helpful short videos on dog and cat care. Watch our experts demonstrate proper techniques to ensure your pet's health and comfort at home."
      sections={sections}
    />
  );
}
