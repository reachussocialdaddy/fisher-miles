-- Create the site_content table
CREATE TABLE IF NOT EXISTS site_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  page_slug TEXT NOT NULL,
  section_key TEXT NOT NULL,
  content_key TEXT NOT NULL,
  content_value TEXT NOT NULL,
  content_type TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(page_slug, section_key, content_key)
);

-- Enable Row Level Security
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow public read access"
  ON site_content
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow authenticated users to update"
  ON site_content
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to insert"
  ON site_content
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Insert initial data
INSERT INTO site_content (page_slug, section_key, content_key, content_value, content_type) VALUES
-- Home Page - Hero
('home', 'hero', 'title', 'Fisher Mills Animal Hospital', 'text'),
('home', 'hero', 'subtitle', 'Call Us today to make an appointment! (519) 260 2900', 'textarea'),
('home', 'hero', 'image_url', 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80', 'image'),
('home', 'hero', 'info_box', 'We Are Accepting New Patients\nWe Are Open Seven Days a Week\nMonday – Friday: 9:00 AM – 6:00 PM\nSaturday: 9:00 AM – 3:00 PM\nSunday: 10:00 AM – 3:00 PM\nHowever, we can be reached through e-mail for EMERGENCIES and we will advise accordingly.\nAccepting Elective Surgeries/Dental and Grooming. PLEASE CALL FOR BOOKINGS\nExam fee will be $100 for emergency visits of new and non-regular clients.\nWe are now providing grooming services! Call today to book your pet in!\nPets Need Tender Love & Care. Just like our Children', 'textarea'),
('home', 'hero', 'dog_image', 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80', 'image'),
('home', 'hero', 'cat_image', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80', 'image'),

-- Home Page - About Preview
('home', 'about', 'title', 'Award-Winning Veterinary Care', 'text'),
('home', 'about', 'description', 'At Fisher Mills Animal Hospital, we believe that every pet deserves the highest standard of medical care. Our state-of-the-art facility is equipped with the latest technology, but it''s our compassionate approach that truly sets us apart.', 'textarea'),
('home', 'about', 'image_url', 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&q=80', 'image'),

-- Home Page - Services Preview
('home', 'services', 'title', 'Our Services', 'text'),
('home', 'services', 'subtitle', 'Comprehensive veterinary care tailored to your pet''s unique needs.', 'textarea'),

-- Global Footer
('global', 'footer', 'emergency_text', 'In the event of an emergency during our normal office hours please call us & proceed directly to our practice. For after hour emergencies, we advise that you contact:', 'textarea'),
('global', 'footer', 'emergency_clinic', 'Emergency Vet Clinic of Waterloo region', 'text'),
('global', 'footer', 'emergency_phone', '519 650 1617', 'text'),
('global', 'footer', 'address', '165 Fisher Mills Rd,\nCambridge, ON N3C 1E1', 'textarea'),
('global', 'footer', 'phone', '(519) 260-2900', 'text'),
('global', 'footer', 'email', 'fishermillsah@gmail.com', 'text'),
('global', 'footer', 'hours_weekday', '9:00 AM – 6:00 PM', 'text'),
('global', 'footer', 'hours_saturday', '9:00 AM – 3:00 PM', 'text'),
('global', 'footer', 'hours_sunday', '10:00 AM – 3:00 PM', 'text'),

-- New Clients
('new-clients', 'header', 'title', 'New Clients', 'text'),
('new-clients', 'header', 'subtitle', 'We know you will be very happy with our services. Our veterinarians and staff are devoted to staying on top of the latest diagnostics, treatments, and wellness programs to maintain your pet''s optimal health. Let''s work together to keep your beloved furry friend happy and healthy!', 'textarea'),
('new-clients', 'header', 'image_url', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80', 'image'),
('new-clients', 'welcome', 'title', 'Our Veterinary Team in Cambridge Welcomes You and Your Pet!', 'text'),
('new-clients', 'welcome', 'paragraph1', 'We always welcome new clients and patients to our full service veterinary practice in Cambridge, On. We know you will be very happy with our services.', 'textarea'),
('new-clients', 'welcome', 'paragraph2', 'We look forward to meeting you and your pets!', 'textarea'),
('new-clients', 'welcome', 'image_url', 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80', 'image'),
('new-clients', 'courtesy', 'title', 'Veterinary Service with Courtesy & Respect!', 'text'),
('new-clients', 'courtesy', 'paragraph1', 'Once a year, you should take your pet in for a check-up. This will include a full physical exam, mouth exam, vaccination, fecal testing, deworming, heart worm testing and prevention. Our Veterinarians will check the health of your pet from head to tail, and you will be very happy you came to Fisher Mills Animal Hospital for service.', 'textarea'),
('new-clients', 'courtesy', 'paragraph2', 'Bring in any medical history you have of your pet when you come to our vet clinic. It''s best to keep a journal of your pet''s health throughout his or her life, including behavioral shifts. If you have something like this, share it with our team. If not, let us know everything that you think will be important. The Veterinarians can still work with whatever information you have.', 'textarea'),
('new-clients', 'cta', 'title', 'Ready to make an appointment?', 'text'),
('new-clients', 'cta', 'button_text', 'Book Now!', 'text'),

-- Team Page
('team', 'header', 'title', 'Meet Our Team', 'text'),
('team', 'header', 'subtitle', 'Our caring and compassionate veterinary team is dedicated to providing exceptional care for your pets. We treat every animal as if they were our own.', 'textarea'),
('team', 'header', 'image_url', 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80', 'image'),
('team', 'intro', 'subtitle', 'Our Caring & Compassionate Veterinary Team!', 'text'),
('team', 'intro', 'title', 'Meet the Veterinarians & Team', 'text'),
('team', 'intro', 'paragraph', 'Meet the Veterinarians & Team of Fisher Mills Animal Hospital in Cambridge, Ontario! We’re pleased to provide exceptional vet care for your pets!', 'textarea'),
('team', 'dr_gupta', 'name', 'Dr. Adarsh Gupta', 'text'),
('team', 'dr_gupta', 'title', 'Veterinarian', 'text'),
('team', 'dr_gupta', 'bio', 'Dr. Adarsh Gupta graduated from the Faculty of Veterinary Medicine at the College of Veterinary Sciences in Hisar, India, in 1976. With a remarkable career spanning over four decades, Dr. Gupta has dedicated himself to delivering exceptional care and service to the community.\n\nAfter relocating to Canada in 2001, Dr. Gupta obtained accreditation from the Canadian Veterinary Medical Association (CVMA) in 2008. He served the Canadian Food Inspection Agency (CFIA) for over 14 years, further enriching his expertise.\n\nDr. Gupta gained valuable experience working at various clinics across the Greater Toronto Area (GTA), where he received extensive training in emergency medicine and critical care. His special interests lie in soft tissue surgeries and internal medicine, areas in which he has developed considerable expertise.\n\nIn 2013, Dr. Gupta became the proud owner of Fisher Mills Animal Hospital, where he continues to practice veterinary medicine with passion and dedication. Driven by a commitment to delivering high-quality care, Dr. Gupta works closely with pets and their owners, ensuring they receive the best possible treatment and support.', 'textarea'),
('team', 'dr_gupta', 'quote', '"Driven by a commitment to delivering high-quality care, ensuring pets receive the best possible treatment."', 'textarea'),
('team', 'dr_gupta', 'image_url', 'https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528841/dr-adarsh-gupta_kaq6u6.jpg', 'image'),
('team', 'dr_singh', 'name', 'Dr. Manika Singh', 'text'),
('team', 'dr_singh', 'title', 'Veterinarian', 'text'),
('team', 'dr_singh', 'bio', 'Dr. Manika Singh joined Fisher Mills Animal Hospital in May 2023, bringing a wealth of experience and knowledge to our team. She earned her veterinary medicine degree from Pantnagar University, India, in 2010, and furthered her education with research programs at Cornell University, USA, and the University of Guelph, Canada. Dr. Manika has received certification from the Canadian Veterinary Medical Association (CVMA).\n\nBefore moving to Canada in 2020, Dr. Singh worked as a mixed animal veterinarian with the State Department in India for 8 years, where she received specialized training in small animal surgery and animal welfare through a program launched by Humane Society International (HSI). Her interests lie in internal medicine, clinical nutrition and soft tissue surgeries. She stays current with the latest developments in veterinary medicine and clinical nutrition. She believes that animal nutrition principles and feeding practices play a crucial role in animal healthcare and disease management.\n\nDr. Manika''s compassion and dedication make her a valuable addition to our team. Outside of work, she''s a devoted mom to her 11-year-old son and passionate about travelling and music.', 'textarea'),
('team', 'dr_singh', 'quote', '"Animal nutrition principles and feeding practices play a crucial role in animal healthcare and disease management."', 'textarea'),
('team', 'dr_singh', 'image_url', 'https://res.cloudinary.com/drbeq3h8m/image/upload/v1773528853/dr-manika-singh_asdzbs.jpg', 'image'),

-- Hospital Policy Page
('policy', 'header', 'title', 'Hospital Policy', 'text'),
('policy', 'header', 'subtitle', 'Our hospital policies are designed to ensure the safety, comfort, and well-being of all our patients, clients, and staff.', 'textarea'),
('policy', 'header', 'image_url', 'https://images.unsplash.com/photo-1584813470613-5b1c1cad3d69?auto=format&fit=crop&q=80', 'image'),
('policy', 'intro', 'subtitle', 'Guidelines & Procedures', 'text'),
('policy', 'intro', 'title', 'Our Commitment to You', 'text'),
('policy', 'intro', 'paragraph', 'We strive to provide the highest quality of care in a safe and welcoming environment. Please review our hospital policies below to help us serve you and your pet better.', 'textarea'),
('policy', 'policy1', 'title', 'Appointment Policy', 'text'),
('policy', 'policy1', 'content', 'To allow ample time for all patients and scheduled surgical procedures, we operate primarily by appointment. Emergency cases shall always receive top priority, which is why occasional appointment delay is inevitable. Please realize that we make a sincere attempt to see each client on time.', 'textarea'),
('policy', 'policy2', 'title', 'Patient Arrival Policy', 'text'),
('policy', 'policy2', 'content', 'For your protection, and that of others, all dogs must be on a leash and properly controlled while in the waiting area or exam rooms. All cats must be presented in an appropriate cat carrier or on a leash.', 'textarea'),
('policy', 'policy3', 'title', 'Payment Policy', 'text'),
('policy', 'policy3', 'content', 'We require full payment at the time that services are rendered. For your convenience, we accept Visa, MasterCard, Discover, American Express, cash and personal checks.', 'textarea'),
('policy', 'policy4', 'title', 'Drop-Off Policy', 'text'),
('policy', 'policy4', 'content', 'For your convenience, drop-off appointments are available. A ''drop off'' means you could bring your pet at the time that works best for you and leave them with us for a couple of hours. Usually we will ask you to drop off sometime in the morning so our doctors can examine the patient in between appointments or at the time purposely reserved for admitted patients.', 'textarea'),
('policy', 'cta', 'title', 'Have questions about our policies?', 'text'),
('policy', 'cta', 'button_text', 'Contact Us', 'text')
ON CONFLICT (page_slug, section_key, content_key) DO UPDATE 
SET content_value = EXCLUDED.content_value,
    content_type = EXCLUDED.content_type,
    updated_at = TIMEZONE('utc'::text, NOW());
