import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronRight, Stethoscope, Heart, Syringe, Activity } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const services = [
  {
    title: "DENTISTRY",
    image: "https://images.unsplash.com/photo-1537151608804-ea2aa1427499?auto=format&fit=crop&q=80&w=600",
    content: (
      <>
        <p className="mb-4">Imagine what your mouth would feel like if you never brushed your teeth or went to the dentist. For many dogs and cats, this is a painful reality. According to the American Veterinary Dental Society, more than 80% of dogs and 70% of cats have dental disease by the age of 3. Dental (or periodontal) disease is the most frequently diagnosed health problem in pets.</p>
        <p className="mb-4">Common signs of dental disease include:</p>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>Yellow or brown buildup (tartar) on the teeth</li>
          <li>Red, swollen, or bleeding gums</li>
          <li>Bad breath</li>
          <li>Excessive drooling</li>
          <li>Changes in eating or chewing habits</li>
          <li>Pawing at the face</li>
          <li>Loose teeth</li>
          <li>Depression</li>
        </ul>
        <p className="mb-4">Even if your dog or cat doesn't have these symptoms, we recommend that you have a veterinarian evaluate your pet's dental health at least once a year. Bacteria and food debris accumulate around the teeth and, if left unchecked, will lead to deterioration of the soft tissue and bone surrounding the teeth. This decay can result in irreversible periodontal disease, tooth loss, and possibly expensive oral surgery.</p>
        <p className="mb-4">Dental disease can also affect other organs in the body: Bacteria in the mouth can get into the bloodstream and cause serious infections in the kidneys, liver, lungs, and heart. If these problems aren't caught and treated quickly enough, they can result in death. A physical exam combined with appropriate laboratory work can determine if infection in the mouth has spread.</p>
        <p>Schedule your pet's dental exam today! We can also show you how to brush your pet's teeth and recommend foods and treats that will help combat plaque and tartar buildup.</p>
      </>
    )
  },
  {
    title: "RADIOLOGY (X-RAYS)",
    image: "https://images.unsplash.com/photo-1584813470613-5b1c1cad3d69?auto=format&fit=crop&q=80&w=600",
    content: (
      <>
        <p className="mb-4">When we need to figure out what's wrong with your pet, we routinely use x-rays to help identify the cause of the problem, rule out possible problems, or provide a list of possible causes. We may also use x-rays during a wellness exam to diagnose potential problems before they become serious.</p>
        <p className="mb-4">X-rays provide valuable information about a pet's bones, gastrointestinal tract (stomach, intestines, colon), respiratory tract (lungs), heart, and genitourinary system (bladder, prostate). We use radiology alone or in conjunction with other diagnostic tools. Interpretation of radiographs requires great skill on the part of the veterinarian.</p>
        <p className="mb-4">We offer digital radiology (x-rays that are captured digitally rather than on film). This technology allows us to provide you with a quicker diagnosis for your pet. Plus, it uses less radiation than traditional x-rays.</p>
        <p className="mb-4">To avoid a blurry image, pets need to remain completely still while an x-ray is taken. In some cases, we may need to sedate your pet or use short-acting general anesthesia.</p>
        <p>If you have any questions about our radiology service or what to expect during your pet's procedure, please don't hesitate to ask.</p>
      </>
    )
  },
  {
    title: "FLEA CONTROL",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=600",
    content: (
      <p>A flea problem on your pet means a flea problem in your home. Understanding the flea life cycle and methods for its control can be a daunting task. We will gladly assist you in this process. We can provide you with safe, effective flea prevention and if necessary, flea treatment. See the flea article in the Pet Health Library of our site.</p>
    )
  },
  {
    title: "DERMATOLOGY (SKIN)",
    image: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&q=80&w=600",
    content: (
      <>
        <p className="mb-4">Skin problems are common in dogs and cats and can be caused by hormonal disorders, allergies, infections, or parasites such as fleas and mites. These issues can be difficult to treat and should be addressed promptly.</p>
        <p className="mb-4">We can often diagnose a skin problem by simply examining your pet. Some dermatologic diseases or conditions do require additional diagnostic procedures to ensure a correct diagnosis. Depending on your pet's symptoms and the results of our physical exam, we may run blood work or perform a urinalysis, skin scraping, or biopsies.</p>
        <p>Contact us if you notice your dog or cat scratching excessively or if he or she develops any bare patches, scabs, scaling, redness, inflammation, lumps, or bumps.</p>
      </>
    )
  },
  {
    title: "CARDIOLOGY (HEART)",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600",
    content: (
      <>
        <p className="mb-4">Although heart problems are found more often in older pets, these conditions can affect pets at any age. Heart disease is usually a life-threatening condition, but early diagnosis and appropriate therapy can extend your pet's life. If caught soon enough, some forms of heart disease can be cured.</p>
        <p className="mb-4">Heart disease can lead to congestive heart failure (CHF), which occurs when the heart can no longer pump blood effectively. If an animal is suffering from CHF, fluid usually accumulates in and around the lungs and sometimes in the abdomen. Congenital heart disease (animals born with a heart problem), valvular heart disease (abnormalities of the heart valves), arrhythmias (rhythm disturbances), and heartworm disease can all lead to CHF.</p>
        <p>Call us if your pet starts breathing rapidly or coughing, loses his or her appetite, tires easily, seems weak, or has trouble exercising. We can discover many heart problems during a physical exam. Additional tests, such as an electrocardiogram (ECG), radiographs (x-rays), and ultrasounds, are usually needed to accurately identify the cause of the heart disease or failure.</p>
      </>
    )
  },
  {
    title: "ENDOCRINOLOGY (HORMONES)",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=600",
    content: (
      <>
        <p className="mb-4">Identifying endocrine problems as early as possible is important in dogs and cats. These serious, potentially life-threatening conditions are more manageable when caught early, allowing us to begin proper treatment.</p>
        <p className="mb-4">The endocrine system is made up of a group of tissues (mostly glands) that release hormones into the bloodstream. These hormones regulate metabolism, growth, development, and reproduction and are dispersed to different areas of the body, depending on the hormone's function. When a hormonal balance is disturbed (by a tumour or autoimmune disease, for instance), an endocrine disorder can develop. "Hyper" refers to an excess of hormone, and "hypo" refers to a deficiency in a hormone. Treatment varies depending on the disease.</p>
        <p className="mb-4">There are several common endocrine disorders found in dogs and cats:</p>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>Diabetes mellitus is caused by a deficiency in or resistance to the hormone insulin.</li>
          <li>Hypothyroidism, which is often diagnosed in dogs, indicates that the animal has low levels of thyroid hormone.</li>
          <li>Hyperthyroidism, which frequently affects cats, indicates that the animal has high levels of thyroid hormones.</li>
          <li>Addison's disease (hypoadrenocorticism) and Cushing's disease (hyperadrenocorticism) can also affect both species, although Cushing's disease is rare in cats.</li>
        </ul>
        <p>Contact us if your pet begins panting excessively, develops any skin issues (such as hair loss or dull coat), or shows any changes in behaviour, energy levels, appetite, weight, water consumption, or urination.</p>
      </>
    )
  },
  {
    title: "MEDICAL ASSESSMENT",
    image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=600",
    content: (
      <>
        <p className="mb-4">To ensure a proper diagnosis, we often need to examine your pet. We begin a medical assessment by looking at your pet's eyes, ears, and skin and checking his or her cardiovascular, neurological, gastrointestinal, and skeletal systems for any abnormalities. We will perform blood and/or urine tests as necessary to check your pet's kidneys, liver, pancreas, and endocrine system, including the thyroid and adrenal glands. Based on your pet's condition, we may recommend further diagnostic tests, such as radiography (x-rays), endoscopy (internal scoping), ultrasound, or biopsy.</p>
        <p>If you're concerned that something may be wrong with your pet, please call us to schedule a medical assessment. Depending on the symptoms, we may ask you to bring in your pet right away.</p>
      </>
    )
  }
];

const AnimatedMedicalSection: React.FC<{ service: typeof services[0], index: number }> = ({ service, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const { getContent } = useContent();

  // Parallax effect for the image, text, and background number
  const imageY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const numberY = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);
  
  // Alternate layout for every other section
  const isEven = index % 2 === 0;

  const dynamicTitle = getContent('medical-services', `section_${index}`, 'title', service.title);
  const dynamicImage = getContent('medical-services', `section_${index}`, 'image', service.image);
  const dynamicContent = getContent('medical-services', `section_${index}`, 'content', '');

  return (
    <div ref={ref} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-16 items-center relative`}>
      {/* Big Parallax Number */}
      <motion.div 
        style={{ y: numberY }}
        className={`absolute top-10 ${isEven ? 'right-0 lg:-right-10' : 'left-0 lg:-left-10'} text-[12rem] lg:text-[18rem] font-black text-gray-100/60 -z-10 leading-none select-none pointer-events-none`}
      >
        {String(index + 1).padStart(2, '0')}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full lg:w-1/2 overflow-hidden rounded-3xl shadow-2xl aspect-[4/3] relative group"
      >
        <motion.img 
          src={dynamicImage} 
          alt={dynamicTitle} 
          style={{ y: imageY, scale: 1.2 }}
          className="absolute inset-0 w-full h-full object-cover origin-center transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </motion.div>
      
      <motion.div 
        style={{ y: textY }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="w-full lg:w-1/2 space-y-6 relative bg-white/80 backdrop-blur-sm p-6 lg:p-8 rounded-3xl border border-gray-50 shadow-sm"
      >
        {/* Point indicator */}
        <div className="flex items-center gap-4 mb-2">
          <span className="flex items-center justify-center w-12 h-12 rounded-full bg-secondary/10 text-secondary font-bold text-xl shadow-inner">
            {index + 1}
          </span>
          <div className="h-px bg-secondary/30 flex-grow"></div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-primary uppercase tracking-tight relative inline-block">
          {dynamicTitle}
        </h2>
        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed pt-2">
          {dynamicContent ? (
            <div dangerouslySetInnerHTML={{ __html: dynamicContent }} />
          ) : (
            service.content
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function MedicalServicesPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  const { getContent } = useContent();

  const bgY1 = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const bgY2 = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  const bgY3 = useTransform(scrollYProgress, [0, 1], ["20%", "120%"]);
  const bgY4 = useTransform(scrollYProgress, [0, 1], ["-20%", "-120%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  const headerTitle = getContent('medical-services', 'header', 'title', 'Medical Services');
  const headerIntro = getContent('medical-services', 'header', 'intro', "We are equipped to handle a wide variety of medical conditions, including emergencies. Because we can perform many diagnostic procedures in-house, we can often give you immediate answers and start treating your pet faster. In some cases, your pet may require hospitalization and further diagnostic tests. Please take a look at the more detailed descriptions of medical services we offer, or call us to discuss your pet's needs.");
  const ctaTitle = getContent('medical-services', 'cta', 'title', 'Ready to make an appointment?');
  const ctaButtonText = getContent('medical-services', 'cta', 'button_text', 'Book Now!');

  return (
    <div ref={containerRef} className="pt-32 pb-0 bg-white min-h-screen overflow-hidden relative">
      {/* Parallax Background Elements */}
      <motion.div 
        className="absolute top-40 left-10 text-primary/5 pointer-events-none z-0"
        style={{ y: bgY1, rotate }}
      >
        <Stethoscope size={200} />
      </motion.div>
      <motion.div 
        className="absolute top-1/4 right-10 text-secondary/5 pointer-events-none z-0"
        style={{ y: bgY2, rotate }}
      >
        <Heart size={150} />
      </motion.div>
      <motion.div 
        className="absolute top-1/2 left-20 text-primary/5 pointer-events-none z-0"
        style={{ y: bgY3, rotate }}
      >
        <Syringe size={180} />
      </motion.div>
      <motion.div 
        className="absolute bottom-1/4 right-20 text-secondary/5 pointer-events-none z-0"
        style={{ y: bgY4, rotate }}
      >
        <Activity size={220} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16 md:mb-24"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6 uppercase tracking-tight">{headerTitle}</h1>
          <div className="flex flex-wrap items-center text-sm md:text-base text-gray-500 mb-8 font-medium">
            <a href="#" className="hover:text-secondary transition-colors">Home</a>
            <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0" />
            <a href="#services" className="hover:text-secondary transition-colors">All Services</a>
            <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0" />
            <span className="text-secondary">Medical Services</span>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="prose prose-lg max-w-4xl text-gray-600 mb-12 border-l-4 border-secondary pl-6 italic"
          >
            <div dangerouslySetInnerHTML={{ __html: headerIntro }} />
          </motion.div>
        </motion.div>

        {/* Sections */}
        <div className="space-y-24 md:space-y-32 mb-24">
          {services.map((service, index) => (
            <AnimatedMedicalSection key={index} service={service} index={index} />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-primary py-20 relative overflow-hidden mt-12"
      >
        {/* Decorative background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-secondary rotate-45 opacity-80"></div>
        <div className="absolute bottom-0 right-10 translate-y-1/2 w-32 h-32 bg-white/5 rounded-full"></div>
        <div className="absolute top-10 left-10 w-16 h-16 bg-white/5 rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 uppercase tracking-wider">
            {ctaTitle}
          </h2>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.dispatchEvent(new CustomEvent('open-appointment-popup'))}
            className="inline-block border-2 border-white text-white px-10 py-4 font-bold rounded-full hover:bg-white hover:text-primary transition-all duration-300 uppercase tracking-widest text-sm shadow-lg hover:shadow-xl"
          >
            {ctaButtonText}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
