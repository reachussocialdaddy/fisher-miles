import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { useContent } from "../context/ContentContext";

export default function Team() {
  const { getContent } = useContent();

  const subtitle = getContent('home', 'team', 'subtitle', 'Our Caring & Compassionate Veterinary Team!');
  const title = getContent('home', 'team', 'title', 'Meet the Veterinarians & Team');
  const desc1 = getContent('home', 'team', 'desc_1', 'Meet the Veterinarians & Team of Fisher Mills Animal Hospital in Cambridge, Ontario! We’re pleased to provide exceptional vet care for your pets!');
  const desc2 = getContent('home', 'team', 'desc_2', 'Please call us at (519) 260-2900 to speak to one of our caring veterinary staff members!');

  const drGuptaImage = getContent('home', 'team', 'dr_gupta_image', 'https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528841/dr-adarsh-gupta_kaq6u6.jpg');
  const drGuptaQuote = getContent('home', 'team', 'dr_gupta_quote', '"Driven by a commitment to delivering high-quality care, ensuring pets receive the best possible treatment."');
  const drGuptaName = getContent('home', 'team', 'dr_gupta_name', 'Dr. Adarsh Gupta');
  const drGuptaRole = getContent('home', 'team', 'dr_gupta_role', 'Veterinarian');
  const drGuptaBio1 = getContent('home', 'team', 'dr_gupta_bio_1', 'Dr. Adarsh Gupta graduated from the Faculty of Veterinary Medicine at the College of Veterinary Sciences in Hisar, India, in 1976. With a remarkable career spanning over four decades, Dr. Gupta has dedicated himself to delivering exceptional care and service to the community.');
  const drGuptaBio2 = getContent('home', 'team', 'dr_gupta_bio_2', 'After relocating to Canada in 2001, Dr. Gupta obtained accreditation from the Canadian Veterinary Medical Association (CVMA) in 2008. He served the Canadian Food Inspection Agency (CFIA) for over 14 years, further enriching his expertise.');
  const drGuptaBio3 = getContent('home', 'team', 'dr_gupta_bio_3', 'Dr. Gupta gained valuable experience working at various clinics across the Greater Toronto Area (GTA), where he received extensive training in emergency medicine and critical care. His special interests lie in soft tissue surgeries and internal medicine, areas in which he has developed considerable expertise.');
  const drGuptaBio4 = getContent('home', 'team', 'dr_gupta_bio_4', 'In 2013, Dr. Gupta became the proud owner of Fisher Mills Animal Hospital, where he continues to practice veterinary medicine with passion and dedication. Driven by a commitment to delivering high-quality care, Dr. Gupta works closely with pets and their owners, ensuring they receive the best possible treatment and support.');

  const drSinghImage = getContent('home', 'team', 'dr_singh_image', 'https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528853/dr-manika-singh_asdzbs.jpg');
  const drSinghQuote = getContent('home', 'team', 'dr_singh_quote', '"Animal nutrition principles and feeding practices play a crucial role in animal healthcare and disease management."');
  const drSinghName = getContent('home', 'team', 'dr_singh_name', 'Dr. Manika Singh');
  const drSinghRole = getContent('home', 'team', 'dr_singh_role', 'Veterinarian');
  const drSinghBio1 = getContent('home', 'team', 'dr_singh_bio_1', 'Dr. Manika Singh joined Fisher Mills Animal Hospital in May 2023, bringing a wealth of experience and knowledge to our team. She earned her veterinary medicine degree from Pantnagar University, India, in 2010, and furthered her education with research programs at Cornell University, USA, and the University of Guelph, Canada. Dr. Manika has received certification from the Canadian Veterinary Medical Association (CVMA).');
  const drSinghBio2 = getContent('home', 'team', 'dr_singh_bio_2', 'Before moving to Canada in 2020, Dr. Singh worked as a mixed animal veterinarian with the State Department in India for 8 years, where she received specialized training in small animal surgery and animal welfare through a program launched by Humane Society International (HSI). Her interests lie in internal medicine, clinical nutrition and soft tissue surgeries. She stays current with the latest developments in veterinary medicine and clinical nutrition. She believes that animal nutrition principles and feeding practices play a crucial role in animal healthcare and disease management.');
  const drSinghBio3 = getContent('home', 'team', 'dr_singh_bio_3', 'Dr. Manika\'s compassion and dedication make her a valuable addition to our team. Outside of work, she\'s a devoted mom to her 11-year-old son and passionate about travelling and music.');

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Intro Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-24"
        >
          <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">{subtitle}</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            {title}
          </h3>
          <p className="text-lg text-gray-600 mb-4 leading-relaxed">
            {desc1}
          </p>
          <p className="text-lg text-gray-600 font-medium">
            {desc2}
          </p>
        </motion.div>

        {/* Dr. Gupta (Image Left, Text Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-48 lg:mb-64">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-full overflow-hidden bg-slate-200 relative w-[90%] mx-auto lg:mx-0 lg:w-[85%]">
              <img 
                src={drGuptaImage} 
                alt={drGuptaName} 
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Quote Box */}
            <div className="absolute -bottom-32 lg:-bottom-40 right-0 lg:-right-4 w-[75%] bg-primary text-white p-6 md:p-8 shadow-2xl rounded-tl-3xl rounded-br-3xl">
              <Quote className="w-8 h-8 text-secondary mb-3" />
              <p className="text-base md:text-lg italic font-serif mb-3 leading-relaxed">
                {drGuptaQuote}
              </p>
              <p className="text-xs md:text-sm font-bold tracking-widest uppercase text-white/80">
                — {drGuptaName}
              </p>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6 lg:pl-8 mt-16 lg:mt-0"
          >
            <div>
              <h4 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">{drGuptaRole}</h4>
              <h3 className="text-4xl md:text-5xl font-serif text-primary mb-6">{drGuptaName}</h3>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>{drGuptaBio1}</p>
              <p>{drGuptaBio2}</p>
              <p>{drGuptaBio3}</p>
              <p>{drGuptaBio4}</p>
            </div>
          </motion.div>
        </div>

        {/* Dr. Singh (Text Left, Image Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24 lg:mb-32">
          {/* Text Side (First on Desktop, Second on Mobile) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6 lg:pr-8 order-2 lg:order-1 mt-16 lg:mt-0"
          >
            <div>
              <h4 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">{drSinghRole}</h4>
              <h3 className="text-4xl md:text-5xl font-serif text-primary mb-6">{drSinghName}</h3>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>{drSinghBio1}</p>
              <p>{drSinghBio2}</p>
              <p>{drSinghBio3}</p>
            </div>
          </motion.div>

          {/* Image Side (Second on Desktop, First on Mobile) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="relative order-1 lg:order-2"
          >
            <div className="aspect-square rounded-full overflow-hidden bg-slate-200 relative w-[90%] mx-auto lg:ml-auto lg:mr-0 lg:w-[85%]">
              <img 
                src={drSinghImage} 
                alt={drSinghName} 
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Quote Box */}
            <div className="absolute -bottom-32 lg:-bottom-40 left-0 lg:-left-4 w-[75%] bg-primary text-white p-6 md:p-8 shadow-2xl rounded-tr-3xl rounded-bl-3xl">
              <Quote className="w-8 h-8 text-secondary mb-3" />
              <p className="text-base md:text-lg italic font-serif mb-3 leading-relaxed">
                {drSinghQuote}
              </p>
              <p className="text-xs md:text-sm font-bold tracking-widest uppercase text-white/80">
                — {drSinghName}
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
