import { motion, useScroll, useTransform } from "motion/react";
import React, { useRef, useState } from "react";
import ParallaxDivider from "./ParallaxDivider";
import { useContent } from "../context/ContentContext";

export default function NewClients() {
  const { getContent } = useContent();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [captchaChecked, setCaptchaChecked] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }
    if (!captchaChecked) {
      alert("Please confirm you are not a robot.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch("https://formsubmit.co/ajax/fishermillsah@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          "Subject": "New Client Form Inquiry - Fisher Mills Animal Hospital",
          "First Name": formData.firstName,
          "Last Name": formData.lastName,
          "Phone Number": formData.phone,
          "Email Address": formData.email || "Not Provided",
          "Inquiry Message": formData.message
        })
      });

      if (!response.ok) {
        let errMsg = "Failed to submit inquiry. Please try again.";
        try {
          const data = await response.json();
          if (data && data.message) {
            errMsg = data.message;
          }
        } catch (jsonErr) {}
        throw new Error(errMsg);
      }

      setSubmitStatus('success');
      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        message: ""
      });
      setCaptchaChecked(false);
      setTimeout(() => setSubmitStatus('idle'), 6000);
    } catch (err: any) {
      setSubmitStatus('error');
      alert(err.message || "Something went wrong. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "50%"]);

  const contactRef = useRef(null);
  const { scrollYProgress: contactScroll } = useScroll({
    target: contactRef,
    offset: ["start end", "end start"]
  });
  const contactY = useTransform(contactScroll, [0, 1], ["-20%", "20%"]);

  const headerTitle = getContent('new-clients', 'header', 'title', 'New Clients');
  const headerSubtitle = getContent('new-clients', 'header', 'subtitle', `We know you will be very happy with our services. Our veterinarians and staff are devoted to staying on top of the latest diagnostics, treatments, and wellness programs to maintain your pet's optimal health. Let's work together to keep your beloved furry friend happy and healthy!`);
  const headerImage = getContent('new-clients', 'header', 'image_url', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80');

  const welcomeTitle = getContent('new-clients', 'welcome', 'title', 'Our Veterinary Team in Cambridge Welcomes You and Your Pet!');
  const welcomeP1 = getContent('new-clients', 'welcome', 'paragraph1', 'We always welcome new clients and patients to our full service veterinary practice in Cambridge, On. We know you will be very happy with our services.');
  const welcomeP2 = getContent('new-clients', 'welcome', 'paragraph2', 'We look forward to meeting you and your pets!');
  const welcomeImage = getContent('new-clients', 'welcome', 'image_url', 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80');

  const courtesyTitle = getContent('new-clients', 'courtesy', 'title', 'Veterinary Service with Courtesy & Respect!');
  const courtesyP1 = getContent('new-clients', 'courtesy', 'paragraph1', 'Once a year, you should take your pet in for a check-up. This will include a full physical exam, mouth exam, vaccination, fecal testing, deworming, heart worm testing and prevention. Our Veterinarians will check the health of your pet from head to tail, and you will be very happy you came to Fisher Mills Animal Hospital for service.');
  const courtesyP2 = getContent('new-clients', 'courtesy', 'paragraph2', "Bring in any medical history you have of your pet when you come to our vet clinic. It's best to keep a journal of your pet's health throughout his or her life, including behavioral shifts. If you have something like this, share it with our team. If not, let us know everything that you think will be important. The Veterinarians can still work with whatever information you have.");

  const ctaTitle = getContent('new-clients', 'cta', 'title', 'Ready to make an appointment?');
  const ctaButtonText = getContent('new-clients', 'cta', 'button_text', 'Book Now!');

  const contactTitle = getContent('new-clients', 'contact', 'title', 'Contact Us');
  const contactImage = getContent('new-clients', 'contact', 'image_url', 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&q=80');

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <div ref={heroRef} className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden pt-24">
        <motion.div 
          style={{ y: heroY }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-black/50 z-10" />
          <img 
            src={headerImage} 
            alt="Woman with cat" 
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
            {headerTitle}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 leading-relaxed"
          >
            {headerSubtitle}
          </motion.p>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6 uppercase leading-tight">
              {welcomeTitle}
            </h2>
            <p className="text-text/80 text-lg mb-6 leading-relaxed">
              {welcomeP1}
            </p>
            <p className="text-text/80 text-lg leading-relaxed">
              {welcomeP2}
            </p>
            <p className="text-text/80 text-lg leading-relaxed mt-6">
              {getContent('new-clients', 'welcome', 'call_text', 'Please call us at')} <a href={`tel:${getContent('common', 'contact', 'phone_raw', '5192602900')}`} className="text-secondary hover:underline font-bold">{getContent('common', 'contact', 'phone', '(519) 260-2900')}</a> {getContent('new-clients', 'welcome', 'call_text_suffix', 'to speak to one of our caring veterinary staff members!')}
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]"
          >
            <img 
              src={welcomeImage} 
              alt="Woman holding a white dog" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>

      {/* Courtesy & Respect Section */}
      <div className="py-16 px-6 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-8 uppercase">
            {courtesyTitle}
          </h2>
          <div className="space-y-6 text-text/80 text-lg leading-relaxed text-left md:text-center">
            <p>
              {courtesyP1}
            </p>
            <p>
              {courtesyP2}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Contact Form Section (Parallax) */}
      <div ref={contactRef} className="relative py-24 overflow-hidden mt-12">
        <motion.div 
          style={{ y: contactY }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-white/80 z-10" />
          <img 
            src={contactImage} 
            alt="Sleeping cat" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-20 max-w-3xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-white/60 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-xl border border-white/40"
          >
            <h2 className="text-2xl font-bold text-primary mb-8 uppercase tracking-wider">{contactTitle}</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Name <span className="text-red-500">*</span></label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <input 
                      type="text" 
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all" 
                    />
                    <span className="text-xs text-gray-500 mt-1 block">First</span>
                  </div>
                  <div>
                    <input 
                      type="text" 
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all" 
                    />
                    <span className="text-xs text-gray-500 mt-1 block">Last</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Phone <span className="text-red-500">*</span></label>
                <input 
                  type="tel" 
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full md:w-1/2 px-4 py-3 bg-white/80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all" 
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full md:w-1/2 px-4 py-3 bg-white/80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all" 
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">How can we help? <span className="text-red-500">*</span></label>
                <textarea 
                  rows={4} 
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all resize-none"
                ></textarea>
              </div>

              {/* Mock reCAPTCHA */}
              <div className="inline-flex items-center gap-4 p-4 bg-gray-50 border border-gray-200 rounded-lg shadow-sm w-64">
                <input 
                  type="checkbox" 
                  checked={captchaChecked}
                  onChange={(e) => setCaptchaChecked(e.target.checked)}
                  className="w-6 h-6 rounded border-gray-300 text-secondary focus:ring-secondary cursor-pointer" 
                />
                <span className="text-sm font-medium text-gray-700">I'm not a robot</span>
                <div className="ml-auto flex flex-col items-center">
                  <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" alt="reCAPTCHA" className="w-6 opacity-80" referrerPolicy="no-referrer" />
                  <span className="text-[10px] text-gray-500 mt-1">reCAPTCHA</span>
                </div>
              </div>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 text-green-800 rounded-xl border border-green-200 text-sm font-medium">
                  Thank you! Your inquiry has been sent successfully. We will get back to you soon.
                </div>
              )}

              <div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-primary text-white font-bold rounded-lg shadow-md hover:bg-primary/90 transition-colors disabled:opacity-75"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary pt-16 pb-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white uppercase tracking-wider">
            {ctaTitle}
          </h2>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-appointment-popup'))}
            className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-primary transition-colors uppercase tracking-wider text-sm"
          >
            {ctaButtonText}
          </button>
        </div>
      </div>
    </div>
  );
}
