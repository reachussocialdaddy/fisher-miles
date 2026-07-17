import React from 'react';
import { motion } from 'motion/react';
import { Newspaper } from 'lucide-react';
import GenericPetHealthPage from './GenericPetHealthPage';

export default function NewsPage() {
  const newsItems = [
    {
      date: { month: "MAR", day: "12", year: "2026" },
      title: "THE TICK TALK: WHAT EVERY PET PARENT SHOULD KNOW BEFORE YOUR NEXT WALK",
      excerpt: "It usually starts with a perfectly normal walk. Your dog is happily uncovering all the secrets in the grass. It's a beautiful day. ..."
    },
    {
      date: { month: "MAR", day: "05", year: "2026" },
      title: "SLAM THE SCAM DAY: AVOIDING PET HEALTH MISINFORMATION ON SOCIAL MEDIA",
      excerpt: "It usually starts with a simple search. For many, the first thing we do when our pet is sick is to search online. Within seconds you get online advice. The advice often sounds confident—and..."
    },
    {
      date: { month: "FEB", day: "26", year: "2026" },
      title: "MORE THAN BAD BREATH: THE RISKS OF IGNORING YOUR PET'S ORAL HEALTH",
      excerpt: "Inflamed gums and tartar aren't just \"dirty teeth.\" They are the start of a disease process that can affect far more than a pet's mouth, if left untreated. ..."
    },
    {
      date: { month: "FEB", day: "19", year: "2026" },
      title: "WHY YOUR VET CAN'T IDENTIFY YOUR DOG'S LUMP BY TOUCH ALONE",
      excerpt: "It's a common question in exam rooms: \"Can't you just tell what it is?\" ..."
    },
    {
      date: { month: "FEB", day: "05", year: "2026" },
      title: "FEBRUARY IS HEART MONTH: DOES YOUR CAT HAVE HEART DISEASE?",
      excerpt: "Cats are masters at hiding illness, and heart disease is no exception. In fact, many cats with heart disease appear completely normal until heart failure or other complications develop. Since February..."
    },
    {
      date: { month: "JAN", day: "30", year: "2026" },
      title: "CHOCOLATE SEASON: GREAT FOR YOU, NOT FOR YOUR DOG",
      excerpt: "Between Christmas, Valentine's Day, and Easter, chocolate is everywhere: on the counter and coffee table, in gift bags you meant to put away. And if you live with a dog, that's dangerous, because..."
    },
    {
      date: { month: "JAN", day: "22", year: "2026" },
      title: "IF WESTMINSTER HAD CLASSES FOR PET DOGS",
      excerpt: "Every year, the Westminster Kennel Club Dog Show rolls around and suddenly we're all watching impeccably groomed dogs trot across green carpet like they have LinkedIn profiles (and they just might)..."
    },
    {
      date: { month: "JAN", day: "15", year: "2026" },
      title: "LIFE SAVING TRAINING",
      excerpt: "Why the Recall Cue Might Be the Most Important Word Your Dog Ever Learns ..."
    }
  ];

  return (
    <GenericPetHealthPage title="News" breadcrumb="News">
      <div className="max-w-5xl mx-auto">
        {/* Filter */}
        <div className="flex justify-end items-center mb-12 gap-4">
          <span className="text-gray-500 text-sm">Show</span>
          <select className="border border-gray-300 rounded px-4 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:border-primary">
            <option>Choose a category</option>
          </select>
        </div>

        {/* News List */}
        <div className="space-y-12">
          {newsItems.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex items-start gap-6 border-b border-gray-100 pb-12 last:border-0 hover:bg-gray-50/50 p-4 rounded-xl transition-colors"
              >
                {/* Date Column */}
                <div className="flex flex-col items-center justify-center w-16 shrink-0 text-gray-400">
                  <span className="text-xs uppercase tracking-widest">{item.date.month}</span>
                  <span className="text-3xl font-light leading-none my-1 text-secondary">{item.date.day}</span>
                  <span className="text-xs">{item.date.year}</span>
                </div>

                {/* Icon */}
                <div className="w-16 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 shadow-inner group-hover:bg-secondary/20 transition-colors">
                  <Newspaper className="text-primary w-6 h-6" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-primary uppercase mb-2 hover:text-secondary cursor-pointer transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Pagination */}
        <div className="flex justify-end items-center mt-16 gap-2 text-sm font-medium text-secondary">
          <span className="text-gray-400">1</span>
          <a href="#" className="hover:text-primary transition-colors">2</a>
          <a href="#" className="hover:text-primary transition-colors">3</a>
          <a href="#" className="hover:text-primary transition-colors">4</a>
          <a href="#" className="hover:text-primary transition-colors">5</a>
          <a href="#" className="hover:text-primary transition-colors">6</a>
          <a href="#" className="hover:text-primary transition-colors ml-2">Next »</a>
        </div>
      </div>
    </GenericPetHealthPage>
  );
}
