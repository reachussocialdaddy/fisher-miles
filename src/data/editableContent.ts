export type EditableField = {
  page_slug: string;
  section_key: string;
  content_key: string;
  label: string;
  type: 'text' | 'textarea' | 'image' | 'richtext';
  default_value: string;
};

export const editableFields: EditableField[] = [
  // Home Page - Hero
  { page_slug: 'home', section_key: 'hero', content_key: 'title', label: 'Hero Title', type: 'text', default_value: 'Fisher Mills Animal Hospital' },
  { page_slug: 'home', section_key: 'hero', content_key: 'subtitle', label: 'Hero Subtitle', type: 'textarea', default_value: 'Call Us today to make an appointment! (519) 260 2900' },
  { page_slug: 'home', section_key: 'hero', content_key: 'image_url', label: 'Hero Background Image', type: 'image', default_value: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80' },
  { page_slug: 'home', section_key: 'hero', content_key: 'info_box', label: 'Hero Info Box', type: 'textarea', default_value: 'We Are Accepting New Patients\nWe Are Open Seven Days a Week\nMonday – Friday: 9:00 AM – 6:00 PM\nSaturday: 9:00 AM – 3:00 PM\nSunday: 10:00 AM – 3:00 PM\nHowever, we can be reached through e-mail for EMERGENCIES and we will advise accordingly.\nAccepting Elective Surgeries/Dental and Grooming. PLEASE CALL FOR BOOKINGS\nExam fee will be $100 for emergency visits of new and non-regular clients.\nWe are now providing grooming services! Call today to book your pet in!\nPets Need Tender Love & Care. Just like our Children' },
  { page_slug: 'home', section_key: 'hero', content_key: 'dog_image', label: 'Hero Dog Image', type: 'image', default_value: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80' },
  { page_slug: 'home', section_key: 'hero', content_key: 'cat_image', label: 'Hero Cat Image', type: 'image', default_value: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80' },

  
  // Home Page - Lyme Disease
  { page_slug: 'home', section_key: 'lyme_disease', content_key: 'badge', label: 'Lyme Disease Badge', type: 'text', default_value: 'Tick Warning' },
  { page_slug: 'home', section_key: 'lyme_disease', content_key: 'title_main', label: 'Lyme Disease Title Main', type: 'text', default_value: 'Protect Your Dog From Blacklegged Tick' },
  { page_slug: 'home', section_key: 'lyme_disease', content_key: 'title_highlight', label: 'Lyme Disease Title Highlight', type: 'text', default_value: '(Lyme Disease)' },
  { page_slug: 'home', section_key: 'lyme_disease', content_key: 'description', label: 'Lyme Disease Description', type: 'textarea', default_value: 'Tick bites can cause Lyme disease which can seriously harm your dog. Protect your pet with the Lyme Disease Vaccine recommended by veterinarians.' },
  { page_slug: 'home', section_key: 'lyme_disease', content_key: 'point_1', label: 'Lyme Disease Point 1', type: 'text', default_value: 'Protection from Blacklegged Tick (Lyme Disease)' },
  { page_slug: 'home', section_key: 'lyme_disease', content_key: 'point_2', label: 'Lyme Disease Point 2', type: 'text', default_value: 'Vet Recommended Vaccine' },
  { page_slug: 'home', section_key: 'lyme_disease', content_key: 'point_3', label: 'Lyme Disease Point 3', type: 'text', default_value: 'Annual Protection for Dogs' },
  { page_slug: 'home', section_key: 'lyme_disease', content_key: 'point_4', label: 'Lyme Disease Point 4', type: 'text', default_value: 'Safe and Effective Treatment' },
  { page_slug: 'home', section_key: 'lyme_disease', content_key: 'button_text', label: 'Lyme Disease Button Text', type: 'text', default_value: 'Book Vaccination Now' },
  { page_slug: 'home', section_key: 'lyme_disease', content_key: 'image_url', label: 'Lyme Disease Image', type: 'image', default_value: 'https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528826/dog-injection_rutzhr.png' },
  { page_slug: 'home', section_key: 'lyme_disease', content_key: 'image_badge', label: 'Lyme Disease Image Badge', type: 'text', default_value: 'Vet Recommended Protection' },

  // Home Page - Team
  { page_slug: 'home', section_key: 'team', content_key: 'subtitle', label: 'Team Subtitle', type: 'text', default_value: 'Our Caring & Compassionate Veterinary Team!' },
  { page_slug: 'home', section_key: 'team', content_key: 'title', label: 'Team Title', type: 'text', default_value: 'Meet the Veterinarians & Team' },
  { page_slug: 'home', section_key: 'team', content_key: 'desc_1', label: 'Team Description 1', type: 'textarea', default_value: 'Meet the Veterinarians & Team of Fisher Mills Animal Hospital in Cambridge, Ontario! We’re pleased to provide exceptional vet care for your pets!' },
  { page_slug: 'home', section_key: 'team', content_key: 'desc_2', label: 'Team Description 2', type: 'textarea', default_value: 'Please call us at (519) 260-2900 to speak to one of our caring veterinary staff members!' },
  
  { page_slug: 'home', section_key: 'team', content_key: 'dr_gupta_image', label: 'Dr. Gupta Image', type: 'image', default_value: 'https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528841/dr-adarsh-gupta_kaq6u6.jpg' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_gupta_quote', label: 'Dr. Gupta Quote', type: 'textarea', default_value: '"Driven by a commitment to delivering high-quality care, ensuring pets receive the best possible treatment."' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_gupta_name', label: 'Dr. Gupta Name', type: 'text', default_value: 'Dr. Adarsh Gupta' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_gupta_role', label: 'Dr. Gupta Role', type: 'text', default_value: 'Veterinarian' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_gupta_bio_1', label: 'Dr. Gupta Bio 1', type: 'textarea', default_value: 'Dr. Adarsh Gupta graduated from the Faculty of Veterinary Medicine at the College of Veterinary Sciences in Hisar, India, in 1976. With a remarkable career spanning over four decades, Dr. Gupta has dedicated himself to delivering exceptional care and service to the community.' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_gupta_bio_2', label: 'Dr. Gupta Bio 2', type: 'textarea', default_value: 'After relocating to Canada in 2001, Dr. Gupta obtained accreditation from the Canadian Veterinary Medical Association (CVMA) in 2008. He served the Canadian Food Inspection Agency (CFIA) for over 14 years, further enriching his expertise.' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_gupta_bio_3', label: 'Dr. Gupta Bio 3', type: 'textarea', default_value: 'Dr. Gupta gained valuable experience working at various clinics across the Greater Toronto Area (GTA), where he received extensive training in emergency medicine and critical care. His special interests lie in soft tissue surgeries and internal medicine, areas in which he has developed considerable expertise.' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_gupta_bio_4', label: 'Dr. Gupta Bio 4', type: 'textarea', default_value: 'In 2013, Dr. Gupta became the proud owner of Fisher Mills Animal Hospital, where he continues to practice veterinary medicine with passion and dedication. Driven by a commitment to delivering high-quality care, Dr. Gupta works closely with pets and their owners, ensuring they receive the best possible treatment and support.' },

  { page_slug: 'home', section_key: 'team', content_key: 'dr_singh_image', label: 'Dr. Singh Image', type: 'image', default_value: 'https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528853/dr-manika-singh_asdzbs.jpg' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_singh_quote', label: 'Dr. Singh Quote', type: 'textarea', default_value: '"Animal nutrition principles and feeding practices play a crucial role in animal healthcare and disease management."' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_singh_name', label: 'Dr. Singh Name', type: 'text', default_value: 'Dr. Manika Singh' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_singh_role', label: 'Dr. Singh Role', type: 'text', default_value: 'Veterinarian' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_singh_bio_1', label: 'Dr. Singh Bio 1', type: 'textarea', default_value: 'Dr. Manika Singh joined Fisher Mills Animal Hospital in May 2023, bringing a wealth of experience and knowledge to our team. She earned her veterinary medicine degree from Pantnagar University, India, in 2010, and furthered her education with research programs at Cornell University, USA, and the University of Guelph, Canada. Dr. Manika has received certification from the Canadian Veterinary Medical Association (CVMA).' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_singh_bio_2', label: 'Dr. Singh Bio 2', type: 'textarea', default_value: 'Before moving to Canada in 2020, Dr. Singh worked as a mixed animal veterinarian with the State Department in India for 8 years, where she received specialized training in small animal surgery and animal welfare through a program launched by Humane Society International (HSI). Her interests lie in internal medicine, clinical nutrition and soft tissue surgeries. She stays current with the latest developments in veterinary medicine and clinical nutrition. She believes that animal nutrition principles and feeding practices play a crucial role in animal healthcare and disease management.' },
  { page_slug: 'home', section_key: 'team', content_key: 'dr_singh_bio_3', label: 'Dr. Singh Bio 3', type: 'textarea', default_value: "Dr. Manika's compassion and dedication make her a valuable addition to our team. Outside of work, she's a devoted mom to her 11-year-old son and passionate about travelling and music." },

  // Home Page - About Preview
  { page_slug: 'home', section_key: 'about', content_key: 'title', label: 'About Title', type: 'text', default_value: 'Award-Winning Veterinary Care' },
  { page_slug: 'home', section_key: 'about', content_key: 'description', label: 'About Description', type: 'textarea', default_value: "At Fisher Mills Animal Hospital, we believe that every pet deserves the highest standard of medical care. Our state-of-the-art facility is equipped with the latest technology, but it's our compassionate approach that truly sets us apart." },
  { page_slug: 'home', section_key: 'about', content_key: 'image_url', label: 'About Image', type: 'image', default_value: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&q=80' },

  // Home Page - Parallax Dividers
  { page_slug: 'home', section_key: 'parallax_1', content_key: 'image_url', label: 'Divider 1 Image', type: 'image', default_value: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80' },
  { page_slug: 'home', section_key: 'parallax_1', content_key: 'text', label: 'Divider 1 Text', type: 'text', default_value: 'Compassionate Care' },
  { page_slug: 'home', section_key: 'parallax_2', content_key: 'image_url', label: 'Divider 2 Image', type: 'image', default_value: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80' },
  { page_slug: 'home', section_key: 'parallax_2', content_key: 'text', label: 'Divider 2 Text', type: 'text', default_value: 'Expert Veterinary Services' },
  { page_slug: 'home', section_key: 'parallax_3', content_key: 'image_url', label: 'Divider 3 Image', type: 'image', default_value: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80' },
  { page_slug: 'home', section_key: 'parallax_3', content_key: 'text', label: 'Divider 3 Text', type: 'text', default_value: 'Award Winning Hospital' },
  { page_slug: 'home', section_key: 'parallax_4', content_key: 'image_url', label: 'Divider 4 Image', type: 'image', default_value: 'https://images.unsplash.com/photo-1623387641168-d9804dd9d10e?auto=format&fit=crop&q=80' },
  { page_slug: 'home', section_key: 'parallax_4', content_key: 'text', label: 'Divider 4 Text', type: 'text', default_value: 'Book Your Appointment' },

  // Home Page - Services Preview
  { page_slug: 'home', section_key: 'services', content_key: 'title', label: 'Services Title', type: 'text', default_value: 'Our Services' },
  { page_slug: 'home', section_key: 'services', content_key: 'subtitle', label: 'Services Subtitle', type: 'textarea', default_value: "Comprehensive veterinary care tailored to your pet's unique needs." },
  { page_slug: 'home', section_key: 'services', content_key: 'pet_services_title', label: 'Pet Services Title', type: 'text', default_value: 'Pet Services' },
  { page_slug: 'home', section_key: 'services', content_key: 'pet_services_desc', label: 'Pet Services Description', type: 'textarea', default_value: 'The Fisher Mills Animal Hospital offers a wide range of veterinary services. If you’re ready to see our expert veterinary team, call Fisher Mills Animal Hospital today at (519) 260 2900 or make an appointment now.' },
  { page_slug: 'home', section_key: 'services', content_key: 'health_library_title', label: 'Health Library Title', type: 'text', default_value: 'Pet Health Library' },
  { page_slug: 'home', section_key: 'services', content_key: 'health_library_desc', label: 'Health Library Description', type: 'textarea', default_value: 'We are committed to providing you with the latest in pet health information. This information is for educational purposes only to help you understand your pet’s healthcare needs. Please contact us directly for specific concerns about your pet.' },

  // Home Page - Awards
  { page_slug: 'home', section_key: 'awards', content_key: 'title', label: 'Awards Title', type: 'text', default_value: 'Voted Best Animal Hospital' },
  { page_slug: 'home', section_key: 'awards', content_key: 'subtitle', label: 'Awards Subtitle', type: 'textarea', default_value: 'We are proud to be recognized by our community and peers for our dedication to veterinary excellence and compassionate care.' },
  { page_slug: 'home', section_key: 'awards', content_key: 'image_url', label: 'Awards Background', type: 'image', default_value: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80' },
  { page_slug: 'home', section_key: 'awards', content_key: 'award_1_year', label: 'Award 1 Year', type: 'text', default_value: '2023' },
  { page_slug: 'home', section_key: 'awards', content_key: 'award_1_title', label: 'Award 1 Title', type: 'text', default_value: "Reader's Choice Award" },
  { page_slug: 'home', section_key: 'awards', content_key: 'award_2_year', label: 'Award 2 Year', type: 'text', default_value: '2024' },
  { page_slug: 'home', section_key: 'awards', content_key: 'award_2_title', label: 'Award 2 Title', type: 'text', default_value: 'Excellence in Veterinary Care' },
  { page_slug: 'home', section_key: 'awards', content_key: 'award_3_year', label: 'Award 3 Year', type: 'text', default_value: '2025' },
  { page_slug: 'home', section_key: 'awards', content_key: 'award_3_title', label: 'Award 3 Title', type: 'text', default_value: 'Top Rated Local Vet' },

  // Home Page - Reviews
  { page_slug: 'home', section_key: 'reviews', content_key: 'title', label: 'Reviews Title', type: 'text', default_value: 'What Our Clients Say' },
  { page_slug: 'home', section_key: 'reviews', content_key: 'subtitle', label: 'Reviews Subtitle', type: 'text', default_value: 'Testimonials' },

  // Home Page - Contact
  { page_slug: 'home', section_key: 'contact', content_key: 'promo_title', label: 'Promo Title', type: 'text', default_value: 'Take the FMAH Advantage' },
  { page_slug: 'home', section_key: 'contact', content_key: 'promo_subtitle', label: 'Promo Subtitle', type: 'text', default_value: 'Discounts of up to 25% on select services' },
  { page_slug: 'home', section_key: 'contact', content_key: 'promo_desc', label: 'Promo Description', type: 'textarea', default_value: 'Fisher Mills Animal Hospital is proud to offer special discounts. Contact us for more details!' },
  { page_slug: 'home', section_key: 'contact', content_key: 'contact_title', label: 'Contact Title', type: 'text', default_value: 'Ready to make an appointment? Book Now!' },
  { page_slug: 'home', section_key: 'contact', content_key: 'contact_subtitle', label: 'Contact Subtitle', type: 'text', default_value: 'Contact Us' },
  { page_slug: 'home', section_key: 'contact', content_key: 'contact_desc', label: 'Contact Description', type: 'textarea', default_value: 'Fill out the form below and our team will get back to you as soon as possible to confirm your appointment.' },

  // Footer
  { page_slug: 'global', section_key: 'footer', content_key: 'emergency_text', label: 'Emergency Text', type: 'textarea', default_value: 'In the event of an emergency during our normal office hours please call us & proceed directly to our practice. For after hour emergencies, we advise that you contact:' },
  { page_slug: 'global', section_key: 'footer', content_key: 'emergency_clinic', label: 'Emergency Clinic Name', type: 'text', default_value: 'Emergency Vet Clinic of Waterloo region' },
  { page_slug: 'global', section_key: 'footer', content_key: 'emergency_phone', label: 'Emergency Phone', type: 'text', default_value: '519 650 1617' },
  { page_slug: 'global', section_key: 'footer', content_key: 'address', label: 'Address', type: 'textarea', default_value: '165 Fisher Mills Rd,\\nCambridge, ON N3C 1E1' },
  { page_slug: 'global', section_key: 'footer', content_key: 'phone', label: 'Phone Number', type: 'text', default_value: '(519) 260-2900' },
  { page_slug: 'global', section_key: 'footer', content_key: 'email', label: 'Email', type: 'text', default_value: 'fishermillsah@gmail.com' },
  { page_slug: 'global', section_key: 'footer', content_key: 'hours_weekday', label: 'Weekday Hours', type: 'text', default_value: '9:00 AM – 6:00 PM' },
  { page_slug: 'global', section_key: 'footer', content_key: 'hours_saturday', label: 'Saturday Hours', type: 'text', default_value: '9:00 AM – 3:00 PM' },
  { page_slug: 'global', section_key: 'footer', content_key: 'hours_sunday', label: 'Sunday Hours', type: 'text', default_value: '10:00 AM – 3:00 PM' },

  // New Clients
  { page_slug: 'new-clients', section_key: 'header', content_key: 'title', label: 'New Clients Title', type: 'text', default_value: 'New Clients' },
  { page_slug: 'new-clients', section_key: 'header', content_key: 'subtitle', label: 'New Clients Subtitle', type: 'textarea', default_value: "We know you will be very happy with our services. Our veterinarians and staff are devoted to staying on top of the latest diagnostics, treatments, and wellness programs to maintain your pet's optimal health. Let's work together to keep your beloved furry friend happy and healthy!" },
  { page_slug: 'new-clients', section_key: 'header', content_key: 'image_url', label: 'Header Image', type: 'image', default_value: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80' },
  
  { page_slug: 'new-clients', section_key: 'welcome', content_key: 'title', label: 'Welcome Title', type: 'text', default_value: 'Our Veterinary Team in Cambridge Welcomes You and Your Pet!' },
  { page_slug: 'new-clients', section_key: 'welcome', content_key: 'paragraph1', label: 'Welcome Paragraph 1', type: 'textarea', default_value: 'We always welcome new clients and patients to our full service veterinary practice in Cambridge, On. We know you will be very happy with our services.' },
  { page_slug: 'new-clients', section_key: 'welcome', content_key: 'paragraph2', label: 'Welcome Paragraph 2', type: 'textarea', default_value: 'We look forward to meeting you and your pets!' },
  { page_slug: 'new-clients', section_key: 'welcome', content_key: 'image_url', label: 'Welcome Image', type: 'image', default_value: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80' },

  { page_slug: 'new-clients', section_key: 'courtesy', content_key: 'title', label: 'Courtesy Title', type: 'text', default_value: 'Veterinary Service with Courtesy & Respect!' },
  { page_slug: 'new-clients', section_key: 'courtesy', content_key: 'paragraph1', label: 'Courtesy Paragraph 1', type: 'textarea', default_value: 'Once a year, you should take your pet in for a check-up. This will include a full physical exam, mouth exam, vaccination, fecal testing, deworming, heart worm testing and prevention. Our Veterinarians will check the health of your pet from head to tail, and you will be very happy you came to Fisher Mills Animal Hospital for service.' },
  { page_slug: 'new-clients', section_key: 'courtesy', content_key: 'paragraph2', label: 'Courtesy Paragraph 2', type: 'textarea', default_value: "Bring in any medical history you have of your pet when you come to our vet clinic. It's best to keep a journal of your pet's health throughout his or her life, including behavioral shifts. If you have something like this, share it with our team. If not, let us know everything that you think will be important. The Veterinarians can still work with whatever information you have." },

  { page_slug: 'new-clients', section_key: 'cta', content_key: 'title', label: 'CTA Title', type: 'text', default_value: 'Ready to make an appointment?' },
  { page_slug: 'new-clients', section_key: 'cta', content_key: 'button_text', label: 'CTA Button Text', type: 'text', default_value: 'Book Now!' },

  // Team Page
  { page_slug: 'team', section_key: 'header', content_key: 'title', label: 'Team Header Title', type: 'text', default_value: 'Meet Our Team' },
  { page_slug: 'team', section_key: 'header', content_key: 'subtitle', label: 'Team Header Subtitle', type: 'textarea', default_value: 'Our caring and compassionate veterinary team is dedicated to providing exceptional care for your pets. We treat every animal as if they were our own.' },
  { page_slug: 'team', section_key: 'header', content_key: 'image_url', label: 'Team Header Image', type: 'image', default_value: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80' },
  
  { page_slug: 'team', section_key: 'intro', content_key: 'subtitle', label: 'Intro Subtitle', type: 'text', default_value: 'Our Caring & Compassionate Veterinary Team!' },
  { page_slug: 'team', section_key: 'intro', content_key: 'title', label: 'Intro Title', type: 'text', default_value: 'Meet the Veterinarians & Team' },
  { page_slug: 'team', section_key: 'intro', content_key: 'paragraph', label: 'Intro Paragraph', type: 'textarea', default_value: 'Meet the Veterinarians & Team of Fisher Mills Animal Hospital in Cambridge, Ontario! We’re pleased to provide exceptional vet care for your pets!' },

  { page_slug: 'team', section_key: 'dr_gupta', content_key: 'name', label: 'Dr. Gupta Name', type: 'text', default_value: 'Dr. Adarsh Gupta' },
  { page_slug: 'team', section_key: 'dr_gupta', content_key: 'title', label: 'Dr. Gupta Title', type: 'text', default_value: 'Veterinarian' },
  { page_slug: 'team', section_key: 'dr_gupta', content_key: 'bio', label: 'Dr. Gupta Bio', type: 'textarea', default_value: 'Dr. Adarsh Gupta graduated from the Faculty of Veterinary Medicine at the College of Veterinary Sciences in Hisar, India, in 1976. With a remarkable career spanning over four decades, Dr. Gupta has dedicated himself to delivering exceptional care and service to the community.\n\nAfter relocating to Canada in 2001, Dr. Gupta obtained accreditation from the Canadian Veterinary Medical Association (CVMA) in 2008. He served the Canadian Food Inspection Agency (CFIA) for over 14 years, further enriching his expertise.\n\nDr. Gupta gained valuable experience working at various clinics across the Greater Toronto Area (GTA), where he received extensive training in emergency medicine and critical care. His special interests lie in soft tissue surgeries and internal medicine, areas in which he has developed considerable expertise.\n\nIn 2013, Dr. Gupta became the proud owner of Fisher Mills Animal Hospital, where he continues to practice veterinary medicine with passion and dedication. Driven by a commitment to delivering high-quality care, Dr. Gupta works closely with pets and their owners, ensuring they receive the best possible treatment and support.' },
  { page_slug: 'team', section_key: 'dr_gupta', content_key: 'quote', label: 'Dr. Gupta Quote', type: 'textarea', default_value: '"Driven by a commitment to delivering high-quality care, ensuring pets receive the best possible treatment."' },
  { page_slug: 'team', section_key: 'dr_gupta', content_key: 'image_url', label: 'Dr. Gupta Image', type: 'image', default_value: 'https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528841/dr-adarsh-gupta_kaq6u6.jpg' },

  { page_slug: 'team', section_key: 'dr_singh', content_key: 'name', label: 'Dr. Singh Name', type: 'text', default_value: 'Dr. Manika Singh' },
  { page_slug: 'team', section_key: 'dr_singh', content_key: 'title', label: 'Dr. Singh Title', type: 'text', default_value: 'Veterinarian' },
  { page_slug: 'team', section_key: 'dr_singh', content_key: 'bio', label: 'Dr. Singh Bio', type: 'textarea', default_value: "Dr. Manika Singh joined Fisher Mills Animal Hospital in May 2023, bringing a wealth of experience and knowledge to our team. She earned her veterinary medicine degree from Pantnagar University, India, in 2010, and furthered her education with research programs at Cornell University, USA, and the University of Guelph, Canada. Dr. Manika has received certification from the Canadian Veterinary Medical Association (CVMA).\n\nBefore moving to Canada in 2020, Dr. Singh worked as a mixed animal veterinarian with the State Department in India for 8 years, where she received specialized training in small animal surgery and animal welfare through a program launched by Humane Society International (HSI). Her interests lie in internal medicine, clinical nutrition and soft tissue surgeries. She stays current with the latest developments in veterinary medicine and clinical nutrition. She believes that animal nutrition principles and feeding practices play a crucial role in animal healthcare and disease management.\n\nDr. Manika's compassion and dedication make her a valuable addition to our team. Outside of work, she's a devoted mom to her 11-year-old son and passionate about travelling and music." },
  { page_slug: 'team', section_key: 'dr_singh', content_key: 'quote', label: 'Dr. Singh Quote', type: 'textarea', default_value: '"Animal nutrition principles and feeding practices play a crucial role in animal healthcare and disease management."' },
  { page_slug: 'team', section_key: 'dr_singh', content_key: 'image_url', label: 'Dr. Singh Image', type: 'image', default_value: 'https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528853/dr-manika-singh_asdzbs.jpg' },

  // Hospital Policy Page
  { page_slug: 'policy', section_key: 'header', content_key: 'title', label: 'Policy Header Title', type: 'text', default_value: 'Hospital Policy' },
  { page_slug: 'policy', section_key: 'header', content_key: 'subtitle', label: 'Policy Header Subtitle', type: 'textarea', default_value: 'Our hospital policies are designed to ensure the safety, comfort, and well-being of all our patients, clients, and staff.' },
  { page_slug: 'policy', section_key: 'header', content_key: 'image_url', label: 'Policy Header Image', type: 'image', default_value: 'https://images.unsplash.com/photo-1584813470613-5b1c1cad3d69?auto=format&fit=crop&q=80' },
  
  { page_slug: 'policy', section_key: 'intro', content_key: 'subtitle', label: 'Intro Subtitle', type: 'text', default_value: 'Guidelines & Procedures' },
  { page_slug: 'policy', section_key: 'intro', content_key: 'title', label: 'Intro Title', type: 'text', default_value: 'Our Commitment to You' },
  { page_slug: 'policy', section_key: 'intro', content_key: 'paragraph', label: 'Intro Paragraph', type: 'textarea', default_value: 'We strive to provide the highest quality of care in a safe and welcoming environment. Please review our hospital policies below to help us serve you and your pet better.' },

  { page_slug: 'policy', section_key: 'policy1', content_key: 'title', label: 'Policy 1 Title', type: 'text', default_value: 'Appointment Policy' },
  { page_slug: 'policy', section_key: 'policy1', content_key: 'content', label: 'Policy 1 Content', type: 'textarea', default_value: 'To allow ample time for all patients and scheduled surgical procedures, we operate primarily by appointment. Emergency cases shall always receive top priority, which is why occasional appointment delay is inevitable. Please realize that we make a sincere attempt to see each client on time.' },

  { page_slug: 'policy', section_key: 'policy2', content_key: 'title', label: 'Policy 2 Title', type: 'text', default_value: 'Patient Arrival Policy' },
  { page_slug: 'policy', section_key: 'policy2', content_key: 'content', label: 'Policy 2 Content', type: 'textarea', default_value: 'For your protection, and that of others, all dogs must be on a leash and properly controlled while in the waiting area or exam rooms. All cats must be presented in an appropriate cat carrier or on a leash.' },

  { page_slug: 'policy', section_key: 'policy3', content_key: 'title', label: 'Policy 3 Title', type: 'text', default_value: 'Payment Policy' },
  { page_slug: 'policy', section_key: 'policy3', content_key: 'content', label: 'Policy 3 Content', type: 'textarea', default_value: 'We require full payment at the time that services are rendered. For your convenience, we accept Visa, MasterCard, Discover, American Express, cash and personal checks.' },

  { page_slug: 'policy', section_key: 'policy4', content_key: 'title', label: 'Policy 4 Title', type: 'text', default_value: 'Drop-Off Policy' },
  { page_slug: 'policy', section_key: 'policy4', content_key: 'content', label: 'Policy 4 Content', type: 'textarea', default_value: "For your convenience, drop-off appointments are available. A 'drop off' means you could bring your pet at the time that works best for you and leave them with us for a couple of hours. Usually we will ask you to drop off sometime in the morning so our doctors can examine the patient in between appointments or at the time purposely reserved for admitted patients." },

  { page_slug: 'policy', section_key: 'cta', content_key: 'title', label: 'CTA Title', type: 'text', default_value: 'Have questions about our policies?' },
  { page_slug: 'policy', section_key: 'cta', content_key: 'button_text', label: 'CTA Button Text', type: 'text', default_value: 'Contact Us' },
  
  // Add more fields as needed...
,
  // Hospital Policy Page
  {
    page_slug: 'hospital-policy',
    section_key: 'hero',
    content_key: 'image',
    label: 'Hero Image',
    type: 'image',
    default_value: 'https://images.unsplash.com/photo-1584813470613-5b1c1cad3d69?auto=format&fit=crop&q=80'
  },
  {
    page_slug: 'hospital-policy',
    section_key: 'hero',
    content_key: 'title',
    label: 'Hero Title',
    type: 'text',
    default_value: 'Hospital Policy'
  },
  {
    page_slug: 'hospital-policy',
    section_key: 'hero',
    content_key: 'subtitle',
    label: 'Hero Subtitle',
    type: 'textarea',
    default_value: 'Our hospital policies are designed to ensure the safety, comfort, and well-being of all our patients, clients, and staff.'
  },
  {
    page_slug: 'hospital-policy',
    section_key: 'policies',
    content_key: 'badge',
    label: 'Policies Badge',
    type: 'text',
    default_value: 'Guidelines & Procedures'
  },
  {
    page_slug: 'hospital-policy',
    section_key: 'policies',
    content_key: 'title',
    label: 'Policies Title',
    type: 'text',
    default_value: 'Our Commitment to You'
  },
  {
    page_slug: 'hospital-policy',
    section_key: 'policies',
    content_key: 'description',
    label: 'Policies Description',
    type: 'textarea',
    default_value: 'We strive to provide the highest quality of care in a safe and welcoming environment. Please review our hospital policies below to help us serve you and your pet better.'
  },
  {
    page_slug: 'hospital-policy',
    section_key: 'cta',
    content_key: 'title',
    label: 'Cta Title',
    type: 'text',
    default_value: 'Have questions about our policies?'
  },
  {
    page_slug: 'hospital-policy',
    section_key: 'cta',
    content_key: 'button_text',
    label: 'Cta Button Text',
    type: 'text',
    default_value: 'Contact Us'
  },
  // Spay and Neuter Page
  {
    page_slug: 'spay-and-neuter',
    section_key: 'hero',
    content_key: 'title',
    label: 'Hero Title',
    type: 'text',
    default_value: 'Spaying'
  },
  {
    page_slug: 'spay-and-neuter',
    section_key: 'hero',
    content_key: 'breadcrumb',
    label: 'Hero Breadcrumb',
    type: 'text',
    default_value: 'Spaying'
  },
  {
    page_slug: 'spay-and-neuter',
    section_key: 'content',
    content_key: 'image',
    label: 'Content Image',
    type: 'image',
    default_value: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800'
  },
  {
    page_slug: 'spay-and-neuter',
    section_key: 'content',
    content_key: 'body',
    label: 'Content Body',
    type: 'richtext',
    default_value: '<p>Spaying your pet has many benefits. The procedure, which prevents female animals from becoming pregnant and reproducing, can help your dog or cat live a longer, healthier life. Spaying will not change your pet\'s personality.</p><p>By spaying your female pet, you\'re protecting her against potentially deadly diseases, including bacterial infections, reproductive tract diseases, and several types of cancer. You also won\'t have to worry about her going into heat. This means avoiding the mess that often accompanies the heat cycle in female dogs and the pacing and crying that happens with female cats. In addition, spaying your pet will help control the dog and cat overpopulation problem, keeping more animals out of shelters.</p><p>Spaying, which involves removing the ovaries and uterus, is a surgical procedure and does need to be performed with the pet under anesthesia. We follow strict protocols and continually monitor your pet\'s vital signs to help ensure her safety. Please see the descriptions under Anesthesia and Patient Monitoring for more information on what we do to keep your pet safe.</p><p>To set up an appointment to have your pet spayed or to learn more about this procedure, call or visit our clinic. If you are struggling with the decision of whether to spay your pet, please call us so we can discuss your concerns.</p>'
  },
  {
    page_slug: 'spay-and-neuter',
    section_key: 'cta',
    content_key: 'title',
    label: 'Cta Title',
    type: 'text',
    default_value: 'Ready to make an appointment?'
  },
  {
    page_slug: 'spay-and-neuter',
    section_key: 'cta',
    content_key: 'button_text',
    label: 'Cta Button Text',
    type: 'text',
    default_value: 'Book Now!'
  },
  // Medical Services Page
  {
    page_slug: 'medical-services',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: 'Medical Services'
  },
  {
    page_slug: 'medical-services',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: 'Medical Services'
  },
  {
    page_slug: 'medical-services',
    section_key: 'header',
    content_key: 'description',
    label: 'Header Description',
    type: 'textarea',
    default_value: 'We are equipped to handle a wide variety of medical conditions, including emergencies. Because we can perform many diagnostic procedures in-house, we can often give you immediate answers and start treating your pet faster. In some cases, your pet may require hospitalization and further diagnostic tests. Please take a look at the more detailed descriptions of medical services we offer, or call us to discuss your pet\'s needs.'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_0',
    content_key: 'title',
    label: 'Service 0 Title',
    type: 'text',
    default_value: 'DENTISTRY'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_0',
    content_key: 'image',
    label: 'Service 0 Image',
    type: 'image',
    default_value: 'https://images.unsplash.com/photo-1537151608804-ea2aa1427499?auto=format&fit=crop&q=80&w=600'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_0',
    content_key: 'content',
    label: 'Service 0 Content',
    type: 'richtext',
    default_value: '<p>Imagine what your mouth would feel like if you never brushed your teeth or went to the dentist. For many dogs and cats, this is a painful reality. According to the American Veterinary Dental Society, more than 80% of dogs and 70% of cats have dental disease by the age of 3. Dental (or periodontal) disease is the most frequently diagnosed health problem in pets.</p><p>Common signs of dental disease include:</p><ul><li>Yellow or brown buildup (tartar) on the teeth</li><li>Red, swollen, or bleeding gums</li><li>Bad breath</li><li>Excessive drooling</li><li>Changes in eating or chewing habits</li><li>Pawing at the face</li><li>Loose teeth</li><li>Depression</li></ul><p>Even if your dog or cat doesn\'t have these symptoms, we recommend that you have a veterinarian evaluate your pet\'s dental health at least once a year. Bacteria and food debris accumulate around the teeth and, if left unchecked, will lead to deterioration of the soft tissue and bone surrounding the teeth. This decay can result in irreversible periodontal disease, tooth loss, and possibly expensive oral surgery.</p><p>Dental disease can also affect other organs in the body: Bacteria in the mouth can get into the bloodstream and cause serious infections in the kidneys, liver, lungs, and heart. If these problems aren\'t caught and treated quickly enough, they can result in death. A physical exam combined with appropriate laboratory work can determine if infection in the mouth has spread.</p><p>Schedule your pet\'s dental exam today! We can also show you how to brush your pet\'s teeth and recommend foods and treats that will help combat plaque and tartar buildup.</p>'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_1',
    content_key: 'title',
    label: 'Service 1 Title',
    type: 'text',
    default_value: 'RADIOLOGY (X-RAYS)'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_1',
    content_key: 'image',
    label: 'Service 1 Image',
    type: 'image',
    default_value: 'https://images.unsplash.com/photo-1584813470613-5b1c1cad3d69?auto=format&fit=crop&q=80&w=600'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_1',
    content_key: 'content',
    label: 'Service 1 Content',
    type: 'richtext',
    default_value: '<p>When we need to figure out what\'s wrong with your pet, we routinely use x-rays to help identify the cause of the problem, rule out possible problems, or provide a list of possible causes. We may also use x-rays during a wellness exam to diagnose potential problems before they become serious.</p><p>X-rays provide valuable information about a pet\'s bones, gastrointestinal tract (stomach, intestines, colon), respiratory tract (lungs), heart, and genitourinary system (bladder, prostate). We use radiology alone or in conjunction with other diagnostic tools. Interpretation of radiographs requires great skill on the part of the veterinarian.</p><p>We offer digital radiology (x-rays that are captured digitally rather than on film). This technology allows us to provide you with a quicker diagnosis for your pet. Plus, it uses less radiation than traditional x-rays.</p><p>To avoid a blurry image, pets need to remain completely still while an x-ray is taken. In some cases, we may need to sedate your pet or use short-acting general anesthesia.</p><p>If you have any questions about our radiology service or what to expect during your pet\'s procedure, please don\'t hesitate to ask.</p>'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_2',
    content_key: 'title',
    label: 'Service 2 Title',
    type: 'text',
    default_value: 'FLEA CONTROL'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_2',
    content_key: 'image',
    label: 'Service 2 Image',
    type: 'image',
    default_value: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=600'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_2',
    content_key: 'content',
    label: 'Service 2 Content',
    type: 'richtext',
    default_value: '<p>A flea problem on your pet means a flea problem in your home. Understanding the flea life cycle and methods for its control can be a daunting task. We will gladly assist you in this process. We can provide you with safe, effective flea prevention and if necessary, flea treatment. See the flea article in the Pet Health Library of our site.</p>'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_3',
    content_key: 'title',
    label: 'Service 3 Title',
    type: 'text',
    default_value: 'DERMATOLOGY (SKIN)'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_3',
    content_key: 'image',
    label: 'Service 3 Image',
    type: 'image',
    default_value: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&q=80&w=600'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_3',
    content_key: 'content',
    label: 'Service 3 Content',
    type: 'richtext',
    default_value: '<p>Skin problems are common in dogs and cats and can be caused by hormonal disorders, allergies, infections, or parasites such as fleas and mites. These issues can be difficult to treat and should be addressed promptly.</p><p>We can often diagnose a skin problem by simply examining your pet. Some dermatologic diseases or conditions do require additional diagnostic procedures to ensure a correct diagnosis. Depending on your pet\'s symptoms and the results of our physical exam, we may run blood work or perform a urinalysis, skin scraping, or biopsies.</p><p>Contact us if you notice your dog or cat scratching excessively or if he or she develops any bare patches, scabs, scaling, redness, inflammation, lumps, or bumps.</p>'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_4',
    content_key: 'title',
    label: 'Service 4 Title',
    type: 'text',
    default_value: 'CARDIOLOGY (HEART)'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_4',
    content_key: 'image',
    label: 'Service 4 Image',
    type: 'image',
    default_value: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_4',
    content_key: 'content',
    label: 'Service 4 Content',
    type: 'richtext',
    default_value: '<p>Although heart problems are found more often in older pets, these conditions can affect pets at any age. Heart disease is usually a life-threatening condition, but early diagnosis and appropriate therapy can extend your pet\'s life. If caught soon enough, some forms of heart disease can be cured.</p><p>Heart disease can lead to congestive heart failure (CHF), which occurs when the heart can no longer pump blood effectively. If an animal is suffering from CHF, fluid usually accumulates in and around the lungs and sometimes in the abdomen. Congenital heart disease (animals born with a heart problem), valvular heart disease (abnormalities of the heart valves), arrhythmias (rhythm disturbances), and heartworm disease can all lead to CHF.</p><p>Call us if your pet starts breathing rapidly or coughing, loses his or her appetite, tires easily, seems weak, or has trouble exercising. We can discover many heart problems during a physical exam. Additional tests, such as an electrocardiogram (ECG), radiographs (x-rays), and ultrasounds, are usually needed to accurately identify the cause of the heart disease or failure.</p>'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_5',
    content_key: 'title',
    label: 'Service 5 Title',
    type: 'text',
    default_value: 'ENDOCRINOLOGY (HORMONES)'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_5',
    content_key: 'image',
    label: 'Service 5 Image',
    type: 'image',
    default_value: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=600'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_5',
    content_key: 'content',
    label: 'Service 5 Content',
    type: 'richtext',
    default_value: '<p>Identifying endocrine problems as early as possible is important in dogs and cats. These serious, potentially life-threatening conditions are more manageable when caught early, allowing us to begin proper treatment.</p><p>The endocrine system is made up of a group of tissues (mostly glands) that release hormones into the bloodstream. These hormones regulate metabolism, growth, development, and reproduction and are dispersed to different areas of the body, depending on the hormone\'s function. When a hormonal balance is disturbed (by a tumour or autoimmune disease, for instance), an endocrine disorder can develop. "Hyper" refers to an excess of hormone, and "hypo" refers to a deficiency in a hormone. Treatment varies depending on the disease.</p><p>There are several common endocrine disorders found in dogs and cats:</p><ul><li>Diabetes mellitus is caused by a deficiency in or resistance to the hormone insulin.</li><li>Hypothyroidism, which is often diagnosed in dogs, indicates that the animal has low levels of thyroid hormone.</li><li>Hyperthyroidism, which frequently affects cats, indicates that the animal has high levels of thyroid hormones.</li><li>Addison\'s disease (hypoadrenocorticism) and Cushing\'s disease (hyperadrenocorticism) can also affect both species, although Cushing\'s disease is rare in cats.</li></ul><p>Contact us if your pet begins panting excessively, develops any skin issues (such as hair loss or dull coat), or shows any changes in behaviour, energy levels, appetite, weight, water consumption, or urination.</p>'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_6',
    content_key: 'title',
    label: 'Service 6 Title',
    type: 'text',
    default_value: 'MEDICAL ASSESSMENT'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_6',
    content_key: 'image',
    label: 'Service 6 Image',
    type: 'image',
    default_value: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=600'
  },
  {
    page_slug: 'medical-services',
    section_key: 'service_6',
    content_key: 'content',
    label: 'Service 6 Content',
    type: 'richtext',
    default_value: '<p>To ensure a proper diagnosis, we often need to examine your pet. We begin a medical assessment by looking at your pet\'s eyes, ears, and skin and checking his or her cardiovascular, neurological, gastrointestinal, and skeletal systems for any abnormalities. We will perform blood and/or urine tests as necessary to check your pet\'s kidneys, liver, pancreas, and endocrine system, including the thyroid and adrenal glands. Based on your pet\'s condition, we may recommend further diagnostic tests, such as radiography (x-rays), endoscopy (internal scoping), ultrasound, or biopsy.</p><p>If you\'re concerned that something may be wrong with your pet, please call us to schedule a medical assessment. Depending on the symptoms, we may ask you to bring in your pet right away.</p>'
  },
  {
    page_slug: 'medical-services',
    section_key: 'cta',
    content_key: 'title',
    label: 'Cta Title',
    type: 'text',
    default_value: 'Ready to make an appointment?'
  },
  {
    page_slug: 'medical-services',
    section_key: 'cta',
    content_key: 'button_text',
    label: 'Cta Button Text',
    type: 'text',
    default_value: 'Book Now!'
  },
  // Service Pages
  {
    page_slug: 'surgical-services',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Surgical Services"
  },
  {
    page_slug: 'surgical-services',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Surgical Services"
  },
  {
    page_slug: 'surgical-services',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'surgical-services',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'surgical-services',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'surgical-services',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'surgical-services',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'surgical-services',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'surgical-services',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'surgical-services',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'surgical-services',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'surgical-services',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'surgical-services',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'surgical-services',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'preventive-services',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Preventive Services"
  },
  {
    page_slug: 'preventive-services',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Preventive Services"
  },
  {
    page_slug: 'preventive-services',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'preventive-services',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'preventive-services',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'preventive-services',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'preventive-services',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'preventive-services',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'preventive-services',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'preventive-services',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'preventive-services',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'preventive-services',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'preventive-services',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'preventive-services',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Health Screening Tests"
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Health Screening Tests"
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'health-screening-tests',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'emergency-care',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Emergency and/or Extended Care"
  },
  {
    page_slug: 'emergency-care',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Emergency and/or Extended Care"
  },
  {
    page_slug: 'emergency-care',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'emergency-care',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'emergency-care',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'emergency-care',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'emergency-care',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'emergency-care',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'emergency-care',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'emergency-care',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'emergency-care',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'emergency-care',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'emergency-care',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'emergency-care',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Anesthesia and Patient Monitoring"
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Anesthesia and Patient Monitoring"
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'anesthesia-and-patient-monitoring',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Nutritional Counseling"
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Nutritional Counseling"
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'nutritional-counseling',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'grooming',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Grooming"
  },
  {
    page_slug: 'grooming',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Grooming"
  },
  {
    page_slug: 'grooming',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'grooming',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'grooming',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'grooming',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'grooming',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'grooming',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'grooming',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'grooming',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'grooming',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'grooming',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'grooming',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'grooming',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Flea Prevention and Control"
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Flea Prevention and Control"
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'flea-and-tick-prevention',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Heartworm Prevention"
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Heartworm Prevention"
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'heartworm-prevention',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Wellness and Vaccination Programs"
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Wellness and Vaccination Programs"
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'wellness-vaccination',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'skin-problems',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Dermatology (Skin)"
  },
  {
    page_slug: 'skin-problems',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Dermatology (Skin)"
  },
  {
    page_slug: 'skin-problems',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'skin-problems',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'skin-problems',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'skin-problems',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'skin-problems',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'skin-problems',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'skin-problems',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'skin-problems',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'skin-problems',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'skin-problems',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'skin-problems',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'skin-problems',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Soft Tissue Surgery"
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Soft Tissue Surgery"
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'soft-tissue-surgery',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'deworming',
    section_key: 'header',
    content_key: 'title',
    label: 'Header Title',
    type: 'text',
    default_value: "Deworming"
  },
  {
    page_slug: 'deworming',
    section_key: 'header',
    content_key: 'breadcrumb',
    label: 'Header Breadcrumb',
    type: 'text',
    default_value: "Deworming"
  },
  {
    page_slug: 'deworming',
    section_key: 'section_0',
    content_key: 'title',
    label: 'Section 0 Title',
    type: 'text',
    default_value: "Section 1 Title"
  },
  {
    page_slug: 'deworming',
    section_key: 'section_0',
    content_key: 'image',
    label: 'Section 0 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'deworming',
    section_key: 'section_0',
    content_key: 'content',
    label: 'Section 0 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'deworming',
    section_key: 'section_1',
    content_key: 'title',
    label: 'Section 1 Title',
    type: 'text',
    default_value: "Section 2 Title"
  },
  {
    page_slug: 'deworming',
    section_key: 'section_1',
    content_key: 'image',
    label: 'Section 1 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'deworming',
    section_key: 'section_1',
    content_key: 'content',
    label: 'Section 1 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'deworming',
    section_key: 'section_2',
    content_key: 'title',
    label: 'Section 2 Title',
    type: 'text',
    default_value: "Section 3 Title"
  },
  {
    page_slug: 'deworming',
    section_key: 'section_2',
    content_key: 'image',
    label: 'Section 2 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'deworming',
    section_key: 'section_2',
    content_key: 'content',
    label: 'Section 2 Content',
    type: 'textarea',
    default_value: ""
  },
  {
    page_slug: 'deworming',
    section_key: 'section_3',
    content_key: 'title',
    label: 'Section 3 Title',
    type: 'text',
    default_value: "Section 4 Title"
  },
  {
    page_slug: 'deworming',
    section_key: 'section_3',
    content_key: 'image',
    label: 'Section 3 Image',
    type: 'image',
    default_value: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80"
  },
  {
    page_slug: 'deworming',
    section_key: 'section_3',
    content_key: 'content',
    label: 'Section 3 Content',
    type: 'textarea',
    default_value: ""
  }
];
