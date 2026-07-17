import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Activity, Syringe, Scissors, Stethoscope, HeartPulse, Bone, ShieldCheck, Heart, BookOpen, Bug, Apple, TestTube, Crosshair, AlertTriangle, PawPrint } from "lucide-react";
import { useContent } from "../context/ContentContext";

const services = [
  {
    title: "Medical Services",
    description: "Comprehensive checkups to keep your pet healthy and happy.",
    icon: <Stethoscope size={32} />,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Spay and Neuter",
    description: "Safe and routine surgical procedures for your pet's long-term health.",
    icon: <Heart size={32} />,
    color: "bg-pink-100 text-pink-600",
  },
  {
    title: "Soft Tissue Surgery",
    description: "State-of-the-art surgical suites for routine and complex procedures.",
    icon: <Activity size={32} />,
    color: "bg-red-100 text-red-600",
  },
  {
    title: "Skin Problems",
    description: "Diagnosis and treatment of dermatological issues and allergies.",
    icon: <ShieldCheck size={32} />,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Wellness & Vaccination",
    description: "Protecting your pets from common and preventable diseases.",
    icon: <Syringe size={32} />,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Deworming",
    description: "Effective treatments to keep your pet free from internal parasites.",
    icon: <Bug size={32} />,
    color: "bg-teal-100 text-teal-600",
  },
  {
    title: "Flea and Tick Prevention",
    description: "Comprehensive prevention plans to protect against external parasites.",
    icon: <ShieldCheck size={32} />,
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    title: "Grooming",
    description: "Professional grooming services to keep your pet looking their best.",
    icon: <Scissors size={32} />,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Nutritional Counseling",
    description: "Expert advice on diet and nutrition for optimal health and weight.",
    icon: <Apple size={32} />,
    color: "bg-lime-100 text-lime-600",
  },
  {
    title: "General Veterinary Services",
    description: "A wide range of general care services for all your pet's needs.",
    icon: <Stethoscope size={32} />,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Anesthesia & Monitoring",
    description: "Safe anesthesia protocols and continuous patient monitoring.",
    icon: <HeartPulse size={32} />,
    color: "bg-rose-100 text-rose-600",
  },
  {
    title: "Emergency Care",
    description: "Immediate attention and critical care when you need it most.",
    icon: <AlertTriangle size={32} />,
    color: "bg-red-100 text-red-600",
  },
  {
    title: "Health Screening Tests",
    description: "Advanced diagnostics and laboratory testing for early detection.",
    icon: <TestTube size={32} />,
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    title: "Preventive Services",
    description: "Proactive care plans to maintain your pet's health year-round.",
    icon: <ShieldCheck size={32} />,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Surgical Services",
    description: "Comprehensive surgical care from routine to advanced procedures.",
    icon: <Crosshair size={32} />,
    color: "bg-violet-100 text-violet-600",
  },
];

export default function Services() {
  const ref = useRef(null);
  const { getContent } = useContent();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax for background elements
  const bgIcon1Y = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const bgIcon2Y = useTransform(scrollYProgress, [0, 1], ["50%", "-50%"]);
  const bgIconRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const servicesTitle = getContent('home', 'services', 'title', 'Our Services');
  const servicesSubtitle = getContent('home', 'services', 'subtitle', 'Comprehensive veterinary care tailored to your pet\'s unique needs.');
  const petServicesTitle = getContent('home', 'services', 'pet_services_title', 'Pet Services');
  const petServicesDesc = getContent('home', 'services', 'pet_services_desc', 'The Fisher Mills Animal Hospital offers a wide range of veterinary services. If you’re ready to see our expert veterinary team, call Fisher Mills Animal Hospital today at (519) 260 2900 or make an appointment now.');
  const healthLibraryTitle = getContent('home', 'services', 'health_library_title', 'Pet Health Library');
  const healthLibraryDesc = getContent('home', 'services', 'health_library_desc', 'We are committed to providing you with the latest in pet health information. This information is for educational purposes only to help you understand your pet’s healthcare needs. Please contact us directly for specific concerns about your pet.');

  const dynamicServices = [
    {
      title: getContent('home', 'services', 'service_1_title', 'Medical Services'),
      description: getContent('home', 'services', 'service_1_desc', 'Comprehensive checkups to keep your pet healthy and happy.'),
      icon: <Stethoscope size={32} />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: getContent('home', 'services', 'service_2_title', 'Spay and Neuter'),
      description: getContent('home', 'services', 'service_2_desc', 'Safe and routine surgical procedures for your pet\'s long-term health.'),
      icon: <Heart size={32} />,
      color: "bg-pink-100 text-pink-600",
    },
    {
      title: getContent('home', 'services', 'service_3_title', 'Soft Tissue Surgery'),
      description: getContent('home', 'services', 'service_3_desc', 'State-of-the-art surgical suites for routine and complex procedures.'),
      icon: <Activity size={32} />,
      color: "bg-red-100 text-red-600",
    },
    {
      title: getContent('home', 'services', 'service_4_title', 'Skin Problems'),
      description: getContent('home', 'services', 'service_4_desc', 'Diagnosis and treatment of dermatological issues and allergies.'),
      icon: <ShieldCheck size={32} />,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: getContent('home', 'services', 'service_5_title', 'Wellness & Vaccination'),
      description: getContent('home', 'services', 'service_5_desc', 'Protecting your pets from common and preventable diseases.'),
      icon: <Syringe size={32} />,
      color: "bg-green-100 text-green-600",
    },
    {
      title: getContent('home', 'services', 'service_6_title', 'Deworming'),
      description: getContent('home', 'services', 'service_6_desc', 'Effective treatments to keep your pet free from internal parasites.'),
      icon: <Bug size={32} />,
      color: "bg-teal-100 text-teal-600",
    },
    {
      title: getContent('home', 'services', 'service_7_title', 'Flea and Tick Prevention'),
      description: getContent('home', 'services', 'service_7_desc', 'Comprehensive prevention plans to protect against external parasites.'),
      icon: <ShieldCheck size={32} />,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      title: getContent('home', 'services', 'service_8_title', 'Grooming'),
      description: getContent('home', 'services', 'service_8_desc', 'Professional grooming services to keep your pet looking their best.'),
      icon: <Scissors size={32} />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: getContent('home', 'services', 'service_9_title', 'Nutritional Counseling'),
      description: getContent('home', 'services', 'service_9_desc', 'Expert advice on diet and nutrition for optimal health and weight.'),
      icon: <Apple size={32} />,
      color: "bg-lime-100 text-lime-600",
    },
    {
      title: getContent('home', 'services', 'service_10_title', 'General Veterinary Services'),
      description: getContent('home', 'services', 'service_10_desc', 'A wide range of general care services for all your pet\'s needs.'),
      icon: <Stethoscope size={32} />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: getContent('home', 'services', 'service_11_title', 'Anesthesia & Monitoring'),
      description: getContent('home', 'services', 'service_11_desc', 'Safe anesthesia protocols and continuous patient monitoring.'),
      icon: <HeartPulse size={32} />,
      color: "bg-rose-100 text-rose-600",
    },
    {
      title: getContent('home', 'services', 'service_12_title', 'Emergency Care'),
      description: getContent('home', 'services', 'service_12_desc', 'Immediate attention and critical care when you need it most.'),
      icon: <AlertTriangle size={32} />,
      color: "bg-red-100 text-red-600",
    },
    {
      title: getContent('home', 'services', 'service_13_title', 'Health Screening Tests'),
      description: getContent('home', 'services', 'service_13_desc', 'Advanced diagnostics and laboratory testing for early detection.'),
      icon: <TestTube size={32} />,
      color: "bg-cyan-100 text-cyan-600",
    },
    {
      title: getContent('home', 'services', 'service_14_title', 'Preventive Services'),
      description: getContent('home', 'services', 'service_14_desc', 'Proactive care plans to maintain your pet\'s health year-round.'),
      icon: <ShieldCheck size={32} />,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      title: getContent('home', 'services', 'service_15_title', 'Surgical Services'),
      description: getContent('home', 'services', 'service_15_desc', 'Comprehensive surgical care from routine to advanced procedures.'),
      icon: <Crosshair size={32} />,
      color: "bg-violet-100 text-violet-600",
    },
  ];

  return (
    <section ref={ref} id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Parallax Background Elements */}
      <motion.div 
        className="absolute top-40 right-10 text-primary/5 pointer-events-none"
        style={{ y: bgIcon1Y, rotate: bgIconRotate }}
      >
        <Stethoscope size={200} />
      </motion.div>
      <motion.div 
        className="absolute bottom-40 left-10 text-secondary/5 pointer-events-none"
        style={{ y: bgIcon2Y, rotate: bgIconRotate }}
      >
        <PawPrint size={150} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">{servicesTitle}</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Comprehensive Care
          </h3>
          <p className="text-lg text-gray-600">
            {servicesSubtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dynamicServices.map((service, index) => {
            // Create a staggered parallax effect for columns
            const yOffset = useTransform(
              scrollYProgress,
              [0, 1],
              [0, (index % 3 === 1 ? -40 : index % 3 === 2 ? 40 : 0)]
            );

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: (index % 3) * 0.15, ease: [0.16, 1, 0.3, 1] }}
                style={{ y: yOffset }}
                className="bg-background rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 border border-gray-100 group"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${service.color}`}>
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold text-primary mb-3">{service.title}</h4>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Info Sections */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-primary/5 p-10 rounded-3xl border border-primary/10 hover:bg-primary/10 transition-colors duration-300"
          >
            <div className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/30">
              <ShieldCheck size={28} />
            </div>
            <h4 className="text-3xl font-bold text-primary mb-4">{petServicesTitle}</h4>
            <p className="text-gray-600 leading-relaxed mb-6">
              {petServicesDesc}
            </p>
            <button className="text-secondary font-bold hover:text-primary transition-colors flex items-center gap-2 group">
              Learn More <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-secondary/5 p-10 rounded-3xl border border-secondary/10 hover:bg-secondary/10 transition-colors duration-300"
          >
            <div className="w-14 h-14 bg-secondary text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-secondary/30">
              <BookOpen size={28} />
            </div>
            <h4 className="text-3xl font-bold text-primary mb-4">{healthLibraryTitle}</h4>
            <p className="text-gray-600 leading-relaxed mb-6">
              {healthLibraryDesc}
            </p>
            <button className="text-secondary font-bold hover:text-primary transition-colors flex items-center gap-2 group">
              Learn More <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </button>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
