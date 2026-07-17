import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2 } from 'lucide-react';

export default function AppointmentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    problem: '',
    date: '',
    time: ''
  });

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener('open-appointment-popup', handleOpen);

    return () => {
      window.removeEventListener('open-appointment-popup', handleOpen);
    };
  }, []);

  const getDayOfWeek = (dateString: string) => {
    if (!dateString) return -1;
    const date = new Date(dateString + 'T00:00:00');
    return date.getDay();
  };

  const getAvailableTimeSlots = (dateString: string) => {
    const day = getDayOfWeek(dateString);
    if (day === 0) { // Sunday
      return ['10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM'];
    } else if (day === 6) { // Saturday
      return ['09:30 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM'];
    } else { // Weekdays (Mon-Fri)
      return ['09:30 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'date') {
      setFormData((prev) => ({ ...prev, date: value, time: '' }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.email && formData.species && formData.problem) {
      setStep(2);
    } else {
      alert('Please fill in all required fields.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.date && formData.time) {
      setIsSubmitting(true);
      try {
        const response = await fetch("https://formsubmit.co/ajax/fishermillsah@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            "Subject": "New Appointment Request - Fisher Mills Animal Hospital",
            "Client Name": formData.name,
            "Phone Number": formData.phone,
            "Email Address": formData.email,
            "Species": formData.species,
            "Problem/Reason for Visit": formData.problem,
            "Preferred Date": formData.date,
            "Preferred Time": formData.time
          })
        });

        if (!response.ok) {
          let errMsg = "Failed to send request. Please try again.";
          try {
            const data = await response.json();
            if (data && data.message) {
              errMsg = data.message;
            }
          } catch (jsonErr) {}
          throw new Error(errMsg);
        }

        setIsSubmitting(false);
        setIsSuccess(true);
        
        // Close popup after showing success message
        setTimeout(() => {
          setIsOpen(false);
          // Reset form for future use
          setTimeout(() => {
            setStep(1);
            setIsSuccess(false);
            setFormData({
              name: '',
              phone: '',
              email: '',
              species: '',
              problem: '',
              date: '',
              time: ''
            });
          }, 500);
        }, 6000);
      } catch (err: any) {
        setIsSubmitting(false);
        alert(err.message || "Something went wrong. Please check your connection and try again.");
      }
    } else {
      alert('Please select a preferred date and time.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => !isSubmitting && !isSuccess && setIsOpen(false)}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary p-6 text-white text-center relative">
              {!isSubmitting && !isSuccess && (
                <button 
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              )}
              <h2 className="text-2xl font-serif font-bold mb-2">Book an Appointment</h2>
              <p className="text-white/80 text-sm">
                {isSuccess ? 'Thank you!' : 'Fill out the form below to schedule a visit.'}
              </p>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8">
              {isSuccess ? (
                <div className="text-center py-4 space-y-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                    className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <CheckCircle2 size={32} />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900">Request Sent Successfully!</h3>
                  <p className="text-gray-600 text-sm leading-relaxed px-2">
                    Your request has been sent, we will get back to you as soon as possible.
                    We will try to accommodate your preferred date and time but we cannot guarantee it due to scheduling issues, emergencies etc.
                  </p>
                </div>
              ) : (
                <form onSubmit={step === 1 ? handleNext : handleSubmit}>
                  {/* Step Indicators */}
                  <div className="flex items-center justify-center mb-8">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 1 ? 'bg-secondary text-white' : 'bg-gray-200 text-gray-500'}`}>1</div>
                    <div className={`w-16 h-1 mx-2 rounded-full ${step >= 2 ? 'bg-secondary' : 'bg-gray-200'}`}></div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 2 ? 'bg-secondary text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
                  </div>

                  {/* Step 1: User Details */}
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User size={18} className="text-gray-400" />
                          </div>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all"
                            placeholder="John Doe"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Phone size={18} className="text-gray-400" />
                            </div>
                            <input
                              type="tel"
                              name="phone"
                              required
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all"
                              placeholder="(123) 456-7890"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Email ID *</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Mail size={18} className="text-gray-400" />
                            </div>
                            <input
                              type="email"
                              name="email"
                              required
                              value={formData.email}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all"
                              placeholder="john@example.com"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Species of Pet *</label>
                        <div className="relative">
                          <select
                            name="species"
                            required
                            value={formData.species}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all appearance-none bg-white text-gray-700"
                          >
                            <option value="" disabled>Choose Species</option>
                            <option value="Dog">Dog</option>
                            <option value="Cat">Cat</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Problem of Pet *</label>
                        <div className="relative">
                          <div className="absolute top-3 left-3 pointer-events-none">
                            <FileText size={18} className="text-gray-400" />
                          </div>
                          <textarea
                            name="problem"
                            required
                            value={formData.problem}
                            onChange={handleChange}
                            rows={2}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all resize-none"
                            placeholder="Please describe the issue..."
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 bg-secondary text-white rounded-xl font-bold text-lg shadow-lg shadow-secondary/30 hover:bg-secondary/90 transition-all hover:-translate-y-0.5 mt-6"
                      >
                        Next Step
                      </button>
                    </motion.div>
                  )}

                  {/* Step 2: Date & Time */}
                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Preferred Date *</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar size={18} className="text-gray-400" />
                          </div>
                          <input
                            type="date"
                            name="date"
                            required
                            value={formData.date}
                            onChange={handleChange}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Preferred Timing *</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Clock size={18} className="text-gray-400" />
                          </div>
                          <select
                            name="time"
                            required
                            value={formData.time}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all appearance-none bg-white text-gray-700"
                          >
                            <option value="" disabled>Choose preferred time slot</option>
                            {formData.date ? (
                              getAvailableTimeSlots(formData.date).map((slot) => (
                                <option key={slot} value={slot}>{slot}</option>
                              ))
                            ) : (
                              <option value="" disabled>Please select a date first</option>
                            )}
                          </select>
                        </div>
                        <p className="text-xs text-red-500 italic mt-2 leading-relaxed">
                          We will try to accommodate your preferred date and time but we cannot guarantee it due to scheduling issues, emergencies etc.
                        </p>
                      </div>

                      <div className="flex gap-4 pt-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="w-1/3 py-4 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-2/3 py-4 bg-secondary text-white rounded-xl font-bold text-lg shadow-lg shadow-secondary/30 hover:bg-secondary/90 transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              Sending Request...
                            </>
                          ) : (
                            'Send Request'
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
