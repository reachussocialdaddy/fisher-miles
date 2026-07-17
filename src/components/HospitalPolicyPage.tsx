import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Clock, CreditCard, ShieldAlert, CalendarCheck } from "lucide-react";
import { useContent } from "../context/ContentContext";

export default function HospitalPolicyPage() {
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "50%"]);
  const { getContent } = useContent();

  const policies = [
    {
      icon: <CalendarCheck className="w-8 h-8 text-secondary" />,
      title: getContent('hospital-policy', 'policy-1', 'title', "Appointment Policy"),
      content: getContent('hospital-policy', 'policy-1', 'content', "To allow ample time for all patients and scheduled surgical procedures, we operate primarily by appointment. Emergency cases shall always receive top priority, which is why occasional appointment delay is inevitable. Please realize that we make a sincere attempt to see each client on time.")
    },
    {
      icon: <Clock className="w-8 h-8 text-secondary" />,
      title: getContent('hospital-policy', 'policy-2', 'title', "Patient Arrival Policy"),
      content: getContent('hospital-policy', 'policy-2', 'content', "For your protection, and that of others, all dogs must be on a leash and properly controlled while in the waiting area or exam rooms. All cats must be presented in an appropriate cat carrier or on a leash.")
    },
    {
      icon: <CreditCard className="w-8 h-8 text-secondary" />,
      title: getContent('hospital-policy', 'policy-3', 'title', "Payment Policy"),
      content: getContent('hospital-policy', 'policy-3', 'content', "We require full payment at the time that services are rendered. For your convenience, we accept Visa, MasterCard, Discover, American Express, cash and personal checks.")
    },
    {
      icon: <ShieldAlert className="w-8 h-8 text-secondary" />,
      title: getContent('hospital-policy', 'policy-4', 'title', "Drop-Off Policy"),
      content: getContent('hospital-policy', 'policy-4', 'content', "For your convenience, drop-off appointments are available. A 'drop off' means you could bring your pet at the time that works best for you and leave them with us for a couple of hours. Usually we will ask you to drop off sometime in the morning so our doctors can examine the patient in between appointments or at the time purposely reserved for admitted patients.")
    }
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <div ref={heroRef} className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden pt-24">
        <motion.div 
          style={{ y: heroY }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src={getContent('hospital-policy', 'hero', 'image') || "https://images.unsplash.com/photo-1584813470613-5b1c1cad3d69?auto=format&fit=crop&q=80"} 
            alt="Hospital Policy" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 uppercase tracking-wider"
          >
            {getContent('hospital-policy', 'hero', 'title') || 'Hospital Policy'}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 leading-relaxed"
          >
            {getContent('hospital-policy', 'hero', 'subtitle') || 'Our hospital policies are designed to ensure the safety, comfort, and well-being of all our patients, clients, and staff.'}
          </motion.p>
        </div>
      </div>

      {/* Policies Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">
              {getContent('hospital-policy', 'policies', 'badge') || 'Guidelines & Procedures'}
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              {getContent('hospital-policy', 'policies', 'title') || 'Our Commitment to You'}
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              {getContent('hospital-policy', 'policies', 'description') || 'We strive to provide the highest quality of care in a safe and welcoming environment. Please review our hospital policies below to help us serve you and your pet better.'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {policies.map((policy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-slate-50 p-10 rounded-3xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mb-6">
                  {policy.icon}
                </div>
                <h4 className="text-2xl font-serif font-bold text-primary mb-4">{policy.title}</h4>
                <p className="text-gray-600 leading-relaxed">{policy.content}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <div className="bg-primary pt-16 pb-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white uppercase tracking-wider">
            {getContent('hospital-policy', 'cta', 'title') || 'Have questions about our policies?'}
          </h2>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-appointment-popup'))}
            className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-primary transition-colors uppercase tracking-wider text-sm"
          >
            {getContent('hospital-policy', 'cta', 'button_text') || 'Contact Us'}
          </button>
        </div>
      </div>
    </div>
  );
}
