import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { useContent } from "../context/ContentContext";

const reviews = [
  {
    id: 1,
    name: "jas",
    pet: "Pug Owner",
    text: "Fisher Mills Animal Hospital is absolutely incredible. The staff are all amazing they are so kind and the compassion they show is what every pet and pet parent needs . I wish I had found them sooner. I was lucky to have found them the last few months of my 16 1/2 year old pugs life he was so calm each time we had gone in .\n\nHe absolutely loved Dr.Singh who is so sweet and you can see how much she cares about animals , my pug was so comfortable around her. I have to give a big shout out to Emily who is one of the most incredible Veterinary Technician I've ever met ! Emily thank you for your compassion and helping us through every detail when we had to put our furbaby down your compassion and caring made one of the hardest days for us a little easier if I could give Emily a 10 star review I would .\n\nHonestly if your looking for a Veterinary Hospital they are all incredible at this location I highly recommend this team !",
    rating: 5,
    image: "https://ui-avatars.com/api/?name=jas&background=4A5568&color=fff"
  },
  {
    id: 2,
    name: "Jake",
    pet: "Oliver's Owner",
    text: "Staff and care is 10/10. We've taken both our dogs here. Our most recent pup had a bacterial infection, everyone was super helpful. Oliver loves going in! They even sat in the dog run with him because he LOVES attention. Thanks for everything!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: 3,
    name: "Samantha Stewart",
    pet: "Dog Owner",
    text: "Fishermills is AMAZING! They are so caring and our dogs love going to see them! They're VERY reasonably priced as well. When comparing the price with an income based clinic, fishermills was basically the same price. I highly recommend this clinic! We will never go elsewhere!",
    rating: 5,
    image: "https://ui-avatars.com/api/?name=Samantha+Stewart&background=5A67D8&color=fff"
  },
  {
    id: 4,
    name: "Jennifer W",
    pet: "Dog Owner",
    text: "I can’t say enough good things about this veterinary clinic! Dr. Gupta and his amazing team are caring, compassionate, and truly go above and beyond for their patients. Their prices are very fair, and the level of care is exceptional. Dr. Gupta is friendly, professional, and easily the best vet I’ve ever dealt with. I’ve been bringing my dogs here for years, and I always feel confident knowing they’re in great hands. Highly recommend! 🐾",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: 5,
    name: "The Happy Place",
    pet: "Dog Owner",
    text: "Brought my dog into this hospital and they were really kind , helpful.\nShe had a spine injury that happened 5 months before. The doctor helped me through it and made the process of putting my dog down that was really hard for me to do , something that was the right thing to do.\nI felt like the doctor has a big heart.\nIt was really hard putting my dog down and I cried a lot.\nI am happy that I found this place and my next pet will definitely be bringing them there.\nIt’s hard to say dog or pet because she was more than that.\nThank you guys!!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

export default function Reviews() {
  const { getContent } = useContent();

  const sectionSubtitle = getContent('home', 'reviews', 'section_subtitle', 'Testimonials');
  const sectionTitle = getContent('home', 'reviews', 'section_title', 'What Our Clients Say');

  const dynamicReviews = [
    {
      id: 1,
      name: getContent('home', 'reviews', 'review_1_name', 'jas'),
      pet: getContent('home', 'reviews', 'review_1_pet', 'Pug Owner'),
      text: getContent('home', 'reviews', 'review_1_text', "Fisher Mills Animal Hospital is absolutely incredible. The staff are all amazing they are so kind and the compassion they show is what every pet and pet parent needs . I wish I had found them sooner. I was lucky to have found them the last few months of my 16 1/2 year old pugs life he was so calm each time we had gone in .\n\nHe absolutely loved Dr.Singh who is so sweet and you can see how much she cares about animals , my pug was so comfortable around her. I have to give a big shout out to Emily who is one of the most incredible Veterinary Technician I've ever met ! Emily thank you for your compassion and helping us through every detail when we had to put our furbaby down your compassion and caring made one of the hardest days for us a little easier if I could give Emily a 10 star review I would .\n\nHonestly if your looking for a Veterinary Hospital they are all incredible at this location I highly recommend this team !"),
      rating: 5,
      image: getContent('home', 'reviews', 'review_1_image', "https://ui-avatars.com/api/?name=jas&background=4A5568&color=fff")
    },
    {
      id: 2,
      name: getContent('home', 'reviews', 'review_2_name', 'Jake'),
      pet: getContent('home', 'reviews', 'review_2_pet', "Oliver's Owner"),
      text: getContent('home', 'reviews', 'review_2_text', "Staff and care is 10/10. We've taken both our dogs here. Our most recent pup had a bacterial infection, everyone was super helpful. Oliver loves going in! They even sat in the dog run with him because he LOVES attention. Thanks for everything!"),
      rating: 5,
      image: getContent('home', 'reviews', 'review_2_image', "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150")
    },
    {
      id: 3,
      name: getContent('home', 'reviews', 'review_3_name', 'Samantha Stewart'),
      pet: getContent('home', 'reviews', 'review_3_pet', "Dog Owner"),
      text: getContent('home', 'reviews', 'review_3_text', "Fishermills is AMAZING! They are so caring and our dogs love going to see them! They're VERY reasonably priced as well. When comparing the price with an income based clinic, fishermills was basically the same price. I highly recommend this clinic! We will never go elsewhere!"),
      rating: 5,
      image: getContent('home', 'reviews', 'review_3_image', "https://ui-avatars.com/api/?name=Samantha+Stewart&background=5A67D8&color=fff")
    },
    {
      id: 4,
      name: getContent('home', 'reviews', 'review_4_name', 'Jennifer W'),
      pet: getContent('home', 'reviews', 'review_4_pet', "Dog Owner"),
      text: getContent('home', 'reviews', 'review_4_text', "I can’t say enough good things about this veterinary clinic! Dr. Gupta and his amazing team are caring, compassionate, and truly go above and beyond for their patients. Their prices are very fair, and the level of care is exceptional. Dr. Gupta is friendly, professional, and easily the best vet I’ve ever dealt with. I’ve been bringing my dogs here for years, and I always feel confident knowing they’re in great hands. Highly recommend! 🐾"),
      rating: 5,
      image: getContent('home', 'reviews', 'review_4_image', "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150")
    },
    {
      id: 5,
      name: getContent('home', 'reviews', 'review_5_name', 'The Happy Place'),
      pet: getContent('home', 'reviews', 'review_5_pet', "Dog Owner"),
      text: getContent('home', 'reviews', 'review_5_text', "Brought my dog into this hospital and they were really kind , helpful.\nShe had a spine injury that happened 5 months before. The doctor helped me through it and made the process of putting my dog down that was really hard for me to do , something that was the right thing to do.\nI felt like the doctor has a big heart.\nIt was really hard putting my dog down and I cried a lot.\nI am happy that I found this place and my next pet will definitely be bringing them there.\nIt’s hard to say dog or pet because she was more than that.\nThank you guys!!"),
      rating: 5,
      image: getContent('home', 'reviews', 'review_5_image', "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150")
    }
  ];

  // Duplicate reviews for seamless infinite scroll
  const duplicatedReviews = [...dynamicReviews, ...dynamicReviews];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <style>{`
        @keyframes infinite-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 45s linear infinite;
        }
        .animate-infinite-scroll:hover {
          animation-play-state: paused;
        }
        
        /* Custom scrollbar for long reviews */
        .review-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .review-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .review-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        .review-scrollbar:hover::-webkit-scrollbar-thumb {
          background: #94a3b8;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">{sectionSubtitle}</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-primary">
            {sectionTitle}
          </h3>
        </motion.div>
      </div>

      <div className="relative w-full overflow-hidden pb-12">
        {/* Gradient masks for smooth fade on edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 w-max px-6 animate-infinite-scroll">
          {duplicatedReviews.map((review, idx) => (
            <div
              key={idx}
              className="w-[320px] md:w-[450px] h-[420px] bg-slate-50 p-8 rounded-3xl border border-gray-100 shadow-lg flex-shrink-0 relative group hover:-translate-y-2 transition-transform duration-300 flex flex-col"
            >
              <Quote className="absolute top-6 right-6 text-secondary/10 w-16 h-16 transform rotate-12 group-hover:rotate-0 transition-transform duration-500" />
              <div className="flex text-yellow-400 mb-6 shrink-0">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} fill="currentColor" size={20} />
                ))}
              </div>
              
              <div className="flex-grow overflow-y-auto pr-4 mb-6 review-scrollbar relative z-10">
                <p className="text-gray-600 text-lg leading-relaxed whitespace-pre-line">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-secondary/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-primary">{review.name}</h4>
                  <p className="text-sm text-secondary font-medium">{review.pet}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
