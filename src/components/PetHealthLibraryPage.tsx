import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Search, ChevronRight } from 'lucide-react';
import GenericPetHealthPage from './GenericPetHealthPage';

export default function PetHealthLibraryPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  const topics = [
    "Behavior & Training", "Breed Characteristics", "Cancer & Tumors",
    "Complementary Medicine", "Dental & Oral Health", "Diagnosis",
    "Diet & Nutrition", "Emergencies", "Infectious Diseases", "Kittens",
    "Medications & Supplements", "Medical Conditions", "Others",
    "Palliative Care", "Pain Management", "Parasites", "Pet Services",
    "Preventive Care & Wellness", "Puppies", "Reproductive Care",
    "Senior Pets", "Surgical Conditions", "Treatment", "With Educator Resources",
    "Zoonotic Diseases"
  ];

  const species = [
    { name: "Birds", icon: "https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528701/birds_icon.png" },
    { name: "Cats", icon: "https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528701/cats_icon.png" },
    { name: "Dogs", icon: "https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528701/dogs_icon.png" },
    { name: "Minipigs", icon: "https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528701/minipigs_icon.png" },
    { name: "Reptiles & Amphibians", icon: "https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528701/reptiles_icon.png" },
    { name: "Small Mammals", icon: "https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528701/small_mammals_icon.png" }
  ];

  return (
    <GenericPetHealthPage title="Pet Health Library" breadcrumb="Pet Health Library">
      <div ref={containerRef} className="flex flex-col lg:flex-row gap-12">
        {/* Left Content */}
        <motion.div style={{ y: textY }} className="lg:w-2/3 space-y-6">
          <p className="text-gray-600 leading-relaxed text-lg font-medium">
            We share the same goal – ensuring your animal companion is healthy and happy!
          </p>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="space-y-6 flex-1">
              <p className="text-gray-600 leading-relaxed">
                Google has made it easy and fast to find health-related information. Although much of it is valuable, sometimes it may be inaccurate or out of date. You need properly documented and approved information to make the best choice for your pet.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We are pleased to provide a library of professionally written articles updated by practice experts and reviewed by practitioners to bring you the most up-to-date, trustworthy pet health information.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Please feel free to browse our library of topics or quickly find the article you need by using our easy-to-use search system.
              </p>
            </div>
            <div className="w-full md:w-1/2 shrink-0 overflow-hidden rounded-3xl shadow-2xl aspect-[4/3] relative group">
              <motion.img 
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80" 
                alt="Dog and baby" 
                style={{ y: imageY, scale: 1.2 }}
                className="absolute inset-0 w-full h-full object-cover origin-center transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        </motion.div>

        {/* Right Sidebar */}
        <motion.div style={{ y: imageY }} className="lg:w-1/3 space-y-8 relative z-10">
          {/* Search */}
          <div className="bg-gray-100 p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold text-gray-800 mb-4 uppercase">Search Articles</h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search Articles" 
                className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded focus:outline-none focus:border-primary"
              />
              <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
            </div>
          </div>

          {/* Filter by Species */}
          <div className="bg-gray-100 p-6 rounded-lg relative shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800 uppercase">Filter By Species</h3>
              <a href="#" className="text-xs text-gray-500 hover:text-primary">View All</a>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Birds", "Cats", "Dogs", "Minipigs", "Reptiles & Amphibians", "Small Mammals"].map((specie, idx) => (
                <div key={idx} className="bg-white hover:bg-gray-50 transition-colors p-2 rounded flex flex-col items-center justify-center text-center cursor-pointer aspect-square shadow-sm border border-gray-100">
                  {/* Using a generic shape for icon placeholder to match the screenshot's silhouette style */}
                  <div className="w-8 h-8 bg-primary/20 rounded-full mb-2"></div>
                  <span className="text-[10px] leading-tight text-gray-600 font-medium">{specie}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Filter by Topic */}
          <div className="bg-gray-100 p-6 rounded-lg relative shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800 uppercase">Filter By Topic</h3>
              <a href="#" className="text-xs text-gray-500 hover:text-primary">View All</a>
            </div>
            <ul className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {topics.map((topic, idx) => (
                <li key={idx}>
                  <a href="#" className="flex items-center text-sm text-primary hover:text-secondary transition-colors py-1 group">
                    <ChevronRight className="w-4 h-4 mr-2 flex-shrink-0 text-secondary/50 group-hover:text-secondary" />
                    {topic}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </GenericPetHealthPage>
  );
}
