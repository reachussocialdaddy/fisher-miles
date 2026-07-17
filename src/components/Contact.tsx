import { motion, useScroll, useTransform } from "motion/react";
import React, { useRef, useState } from "react";
import { PhoneCall, Mail, MapPin, CalendarHeart } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax for background elements
  const float1Y = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  const float2Y = useTransform(scrollYProgress, [0, 1], ["0%", "150%"]);
  const floatRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  // Parallax for the promo card
  const promoY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.message) {
      alert("Please fill in all required fields.");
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
          "Subject": "New Contact Form Inquiry - Fisher Mills Animal Hospital",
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
      setTimeout(() => setSubmitStatus('idle'), 6000);
    } catch (err: any) {
      setSubmitStatus('error');
      alert(err.message || "Something went wrong. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={ref} className="py-24 bg-background relative overflow-hidden">
      {/* Parallax Background Elements */}
      <motion.div 
        className="absolute top-20 left-20 text-secondary/10 pointer-events-none"
        style={{ y: float1Y, rotate: floatRotate }}
      >
        <CalendarHeart size={120} />
      </motion.div>
      <motion.div 
        className="absolute bottom-40 right-20 text-primary/5 pointer-events-none"
        style={{ y: float2Y, rotate: floatRotate }}
      >
        <Mail size={160} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Promo Section */}
        <motion.div 
          style={{ y: promoY }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="bg-primary text-white rounded-3xl p-10 md:p-16 mb-24 text-center relative overflow-hidden shadow-2xl group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <h2 className="text-sm font-bold tracking-widest text-secondary uppercase">Take the FMAH Advantage</h2>
            <h3 className="text-3xl md:text-5xl font-bold">
              Discounts of up to 25% on select services
            </h3>
            <p className="text-lg text-white/80">
              Fisher Mills Animal Hospital is proud to offer special discounts. Contact us for more details!
            </p>
            <div className="pt-4 flex justify-center">
              <button className="flex items-center gap-2 px-8 py-4 bg-secondary text-white rounded-full font-bold shadow-lg shadow-secondary/30 hover:bg-secondary/90 transition-all hover:-translate-y-1 hover:shadow-xl">
                <PhoneCall size={20} className="animate-pulse" />
                <span>(519) 260 2900</span>
              </button>
            </div>
          </div>
          {/* Background decoration */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-secondary/20 rounded-full blur-3xl transition-transform duration-1000 group-hover:scale-150"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/20 rounded-full blur-3xl transition-transform duration-1000 group-hover:scale-150"></div>
        </motion.div>

        {/* Contact Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">Contact Us</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                Ready to make an appointment? Book Now!
              </h3>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed">
              Fill out the form below and our team will get back to you as soon as possible to confirm your appointment.
            </p>

            <div className="space-y-6 pt-4">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Fisher+Mills+Animal+Hospital+165+Fisher+Mills+Rd+Cambridge+ON+N3C+1E1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-gray-600 group cursor-pointer"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold text-primary group-hover:text-secondary transition-colors">Location</p>
                  <p className="group-hover:underline">165 Fisher Mills Rd, Cambridge, ON</p>
                </div>
              </a>
              <a 
                href="tel:5192602900"
                className="flex items-center gap-4 text-gray-600 group cursor-pointer"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                  <PhoneCall size={24} />
                </div>
                <div>
                  <p className="font-bold text-primary group-hover:text-secondary transition-colors">Phone</p>
                  <p className="group-hover:underline">(519) 260 2900</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100 relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">First Name *</label>
                  <input 
                    type="text" 
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Last Name *</label>
                  <input 
                    type="text" 
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors" 
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Phone *</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">How can we help? *</label>
                <textarea 
                  rows={4} 
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors resize-none"
                ></textarea>
              </div>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 text-green-800 rounded-xl border border-green-200 text-sm font-medium">
                  Thank you! Your request has been sent successfully. We will get back to you soon.
                </div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-primary text-white rounded-xl font-bold shadow-lg hover:bg-primary/90 transition-all hover:-translate-y-1 disabled:opacity-75 disabled:hover:translate-y-0"
              >
                {isSubmitting ? "Submitting..." : "Submit Request"}
              </button>
            </form>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
