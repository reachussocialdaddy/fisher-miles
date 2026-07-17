import React from 'react';
import { GenericServicePageProps } from '../components/GenericServicePage';

export const servicesPagesData: Record<string, GenericServicePageProps> = {
  '#surgical-services': {
    title: 'Surgical Services',
    breadcrumb: 'Surgical Services',
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80',
        title: 'SPAYING',
        content: (
          <>
            <p>Spaying your pet has many benefits. The procedure, which prevents female animals from becoming pregnant and reproducing, can help your dog or cat live a longer, healthier life. Spaying will not change your pet's personality.</p>
            <p>By spaying your female pet, you're protecting her against potentially deadly diseases, including bacterial infections, reproductive tract diseases, and several types of cancer. You also won't have to worry about her going into heat. This means avoiding the mess that often accompanies the heat cycle in female dogs and the pacing and crying that happens with female cats. In addition, spaying your pet will help control the dog and cat overpopulation problem, keeping more animals out of shelters.</p>
            <p>Spaying, which involves removing the ovaries and uterus, is a surgical procedure and does need to be performed with the pet under anesthesia. We follow strict protocols and continually monitor your pet's vital signs to help ensure her safety. Please see the descriptions under Anesthesia and Patient Monitoring for more information on what we do to keep your pet safe.</p>
            <p>To set up an appointment to have your pet spayed or to learn more about this procedure, call or visit our clinic. If you are struggling with the decision of whether to spay your pet, please call us so we can discuss your concerns.</p>
          </>
        )
      },
      {
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80',
        title: 'NEUTERING',
        content: (
          <>
            <p>Neutering your pet has many benefits. The procedure, which prevents male animals from reproducing, can help your dog or cat live a longer, healthier life. Neutering will not change your pet's personality.</p>
            <p>By neutering your pet, you're reducing or eliminating his risk for prostate and testicular cancer, as well as sexually transmitted diseases. Neutering will also reduce or eliminate undesirable and embarrassing behavior, including roaming, fighting, humping, and spraying. In addition, neutering your pet will help control the dog and cat overpopulation problem, keeping more animals out of shelters.</p>
            <p>Neutering, which involves removing the testicles, is a surgical procedure and does need to be performed with the pet under anesthesia. We follow strict protocols and continually monitor your pet's vital signs to help ensure his safety. Please see the descriptions under Anesthesia and Patient Monitoring for more information on what we do to keep your pet safe.</p>
            <p>To set up an appointment to have your pet neutered or to learn more about this procedure, please call or visit our clinic. If you are struggling with the decision of whether to neuter your pet, please call us so we can discuss your concerns.</p>
          </>
        )
      },
      {
        image: 'https://images.unsplash.com/photo-1537151608804-ea6f117398b0?auto=format&fit=crop&q=80',
        title: 'SOFT TISSUE SURGERY',
        content: (
          <>
            <p>We perform many types of soft tissue surgeries at our clinic. Soft tissue surgeries are those that are not associated with bone. These surgeries can provide many benefits to pets.</p>
            <p>Probably the most common soft tissue surgery performed on pets is the removal of masses, or lumps. Most of these masses, once removed and tested, are found to be benign (nonharmful); however, occasionally they are more serious. Early removal and accurate diagnosis of a lump is necessary to improve the outcome in your pet if the mass is cancerous.</p>
            <p>If your dog suffers from frequent ear infections, surgical intervention can reduce their occurrence by improving airflow into the ear canal.</p>
            <p>Surgery can also help resolve several problems related to the eyes. Tearing in your pet's eyes can mean an infection is present or may be a sign that the cornea (outer layer of the eye) has been damaged. Surgery may allow the cornea to heal faster with less scarring, improving your pet's ability to see. In some pets, the eyelashes may actually damage the cornea. Surgical intervention improves comfort in these pets, reduces the chances of corneal scarring, and enhances the pet's vision in the long term.</p>
            <p>Please contact us if you'd like to discuss how soft tissue surgery might be able to help your pet.</p>
          </>
        )
      }
    ]
  },
  '#preventive-services': {
    title: 'Preventive Services',
    breadcrumb: 'Preventive Services',
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80',
        title: 'FLEA PREVENTION AND CONTROL',
        content: (
          <>
            <p>Fleas can cause problems for pets ranging from minor to life-threatening. Not only can these parasites cause severe itching, irritation, and allergies, but they can also transmit tapeworms and diseases. Fleas can infest dogs, cats, ferrets, mice, and rats. And fleas don't just stay on pets; they can bite people, too. For more information, contact us or see the flea article in the Pet Health Library on our site.</p>
            <p>You don't want these blood-sucking parasites on your pet or in your home. We can help keep them away or help you get rid of them if they've already found their way inside. Call us to find out how to eliminate and control fleas or to start your pet on a preventive today.</p>
          </>
        )
      },
      {
        image: 'https://images.unsplash.com/photo-1623387641168-d9804dd9d10e?auto=format&fit=crop&q=80',
        title: 'HEARTWORM PREVENTION',
        content: (
          <>
            <p>When they bite, mosquitoes can transmit heartworm infection. And those heartworms can wreak havoc on your dog or cat. These parasites can severely and sometimes fatally damage the heart, lungs, and blood vessels. Some pets may not show any signs of infection; in those that do, symptoms can vary widely.</p>
            <p>In dogs, signs of heartworm disease can range from coughing, fatigue, and weight loss to difficulty breathing and a swollen abdomen (caused by fluid accumulation from heart failure). Canine heartworm infection can also lead to a life-threatening complication called "caval syndrome" (a form of liver failure); without prompt surgical intervention, this condition usually causes death.</p>
            <p>Although often thought to not be susceptible to heartworm infection, cats can indeed get heartworms. Cats can suffer from a syndrome referred to as heartworm-associated respiratory disease (HARD); the symptoms can be subtle and may mimic those of asthma or allergic bronchitis. Signs of respiratory distress, such as rapid or difficult breathing, wheezing, and panting, are common. Other symptoms include coughing, vomiting (typically unrelated to eating), and loss of appetite or weight. Heartworm infection is more difficult to diagnose in cats than it is in dogs.</p>
            <p>Treatment for heartworm infection is far more expensive than prevention—and it can actually kill your dog. There is no approved treatment for cats. Some cats spontaneously rid themselves of the infection; others might not survive it. And even one or two adult heartworms in a cat can cause serious problems.</p>
            <p>Fortunately, there's a way to keep your dog or cat safe: by administering monthly heartworm preventives. Most heartworm medications also protect your pet against other parasites, such as roundworms, hookworms, whipworms, ear mites, fleas, and ticks. We can recommend a regimen of prevention for your pet.</p>
          </>
        )
      },
      {
        image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80',
        title: 'TICK PREVENTION',
        content: (
          <>
            <p>Ticks are becoming more and more prevalent in North America, and they're now being found in areas where people and pets didn't previously encounter ticks. These parasites aren't just a nuisance; they can cause serious—and sometimes deadly—diseases, including Lyme disease, Rocky Mountain spotted fever, babesiosis, ehrlichiosis, and tick paralysis. Contact us immediately if your pet starts coughing or has joint pain, trouble breathing, fever, weakness, or loss of appetite, weight, energy, or coordination.</p>
            <p>Keep ticks off your pet by keeping your dog or cat on a tick preventive. Even indoor-only pets are at risk because ticks can hitch a ride inside on your clothing or shoes. Tick preventives are safe and effective at controlling ticks and the diseases they carry. Call us to get your pet protected today!</p>
            <p>Don't panic if you find a tick on your dog or cat, even if your pet is on a preventive. Some preventives kill ticks after they've come in contact with your pet. Ticks can hide under your pet's fur, so as an added measure of protection, we recommend checking your pet for ticks every time your pet comes in from outside. And don't hesitate to ask us any questions you might have.</p>
          </>
        )
      }
    ]
  },
  '#health-screening-tests': {
    title: 'Health Screening Tests',
    breadcrumb: 'Health Screening Tests',
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80',
        title: 'VON WILLEBRAND\'S DISEASE',
        content: (
          <>
            <p>Knowing if your dog has this condition before an emergency situation arises can mean the difference between life and death. Similar to haemophilia in humans, von Willebrand's disease can result in life-threatening bleeding. Many dogs that carry this disease in their genetic makeup go undetected until a minor surgery or small, superficial injury results in significant blood loss.</p>
            <p>We offer testing for this disease, which is an inheritable trait in some breeds. As many as 50% of Dobermans are affected; other commonly affected breeds include German shepherds, German shorthaired and wirehaired pointers, golden and Chesapeake Bay retrievers, Pembroke Welsh corgis, poodles, Scottish and Manchester terriers, and Shetland sheepdogs. If you have an at-risk breed, we recommend that you have your dog tested.</p>
            <p>Some animals show no signs of the disease but are carriers of this genetic problem. If these dogs are allowed to reproduce, they can pass the disease on to their offspring. If you are a breeder, we strongly recommend testing for von Willebrand's disease before breeding your dogs. Please call us to schedule this test.</p>
          </>
        )
      },
      {
        image: 'https://images.unsplash.com/photo-1537151608804-ea6f117398b0?auto=format&fit=crop&q=80',
        title: 'HIP DYSPLASIA',
        content: (
          <>
            <p>Canine hip dysplasia (abnormal development of the hip joint) begins when the hip joint in a young dog becomes loose or unstable. If left undiagnosed and untreated, this instability causes abnormal wear of the hip cartilage and ultimately progresses to osteoarthritis or degenerative joint disease. Signs of this condition are pain, reluctance to get up or exercise, difficulty climbing stairs, a "bunny-hopping" gait, limping, and lameness, especially after periods of inactivity or exercise.</p>
            <p>Hip dysplasia most commonly affects large- and giant-breed dogs; however, smaller dogs can also be affected. Although genetics often play a role in this disorder, young dogs that grow or gain weight too quickly or get too much high-impact exercise are also at risk. Being overweight can aggravate hip dysplasia.</p>
            <p>We can help prevent or slow this condition by monitoring food intake and ensuring that your dog gets proper exercise as he or she ages. We can also screen your dog for hip dysplasia, using one of two methods. The earlier we can diagnose hip dysplasia, the better the possible outcome for your dog.</p>
            
            <h3 className="text-xl font-bold text-gray-800 mt-6 mb-2">OFA (ORTHOPEDIC FOUNDATION FOR ANIMALS) CERTIFICATION:</h3>
            <p>We can x-ray your dog's hips for hip dysplasia at 2 years of age. We will forward these radiographs to the OFA, where board-certified radiologists will evaluate and grade your dog's hips for OFA certification. Correct positioning of your dog is essential for proper radiographic evaluation, so a general anesthetic is required to make the procedure less stressful for him or her.</p>

            <h3 className="text-xl font-bold text-gray-800 mt-6 mb-2">PENNHIP METHOD:</h3>
            <p>We can x-ray your dog's hips using the PennHIP method for evaluating hip dysplasia in dogs, which can be performed much earlier (at 16 weeks of age) than OFA certification. Requiring a general anesthetic, it involves x-raying your dog's hips in three different positions to measure how loose the joints are and determine the presence or likelihood of osteoarthritis. If you are a breeder, consider using this test to help you select good breeding candidates at a younger age. If your dog competes athletically, consider using this technique to evaluate the future soundness of your dogs or puppies.</p>
            <p>Please call us to discuss your dog's risk of developing hip dysplasia, to schedule a screening, or to discuss treatment options.</p>
          </>
        )
      }
    ]
  },
  '#emergency-care': {
    title: 'Emergency and/or Extended Care',
    breadcrumb: 'Emergency and/or Extended Care',
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80',
        title: 'HOUSE CALLS',
        content: (
          <p>If you or your pet finds veterinary visits stressful or if you would simply prefer a home visit, please call to arrange an appointment at your home.</p>
        )
      },
      {
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80',
        title: 'CONTINUOUS CARE',
        content: (
          <p>We handle our own emergencies, so we can provide your pet with continuous patient care 7 days a week, including holidays.</p>
        )
      }
    ]
  },
  '#anesthesia-and-patient-monitoring': {
    title: 'Anesthesia and Patient Monitoring',
    breadcrumb: 'Anesthesia and Patient Monitoring',
    intro: <p>During surgery and other medical procedures, our team of veterinarians and veterinary technicians monitors all patients to ensure their safety. We monitor every procedure, regardless of whether it's routine or more advanced. The type of anesthesia we use depends on the procedure. Some require general anesthesia, while others may only call for local anesthesia. For more specific information on our protocols, please see the individual descriptions or contact us with any questions.</p>,
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1537151608804-ea6f117398b0?auto=format&fit=crop&q=80',
        title: 'PATIENT MONITORING',
        content: (
          <>
            <p>We monitor our patients to keep them as safe as possible during procedures that require general anesthesia. A veterinary technician will continually assess your pet's heart and respiratory rate, blood pressure, and other vital signs to help prevent any anesthetic risk.</p>
            <p>Please feel free to ask us about our patient monitoring protocol or any concerns you might have about your pet's procedure.</p>
          </>
        )
      },
      {
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80',
        title: 'GENERAL ANESTHESIA',
        content: (
          <>
            <p>For some procedures, your pet will need to be administered general anesthesia so that he or she will be unconscious and not feel pain. Many pet owners worry about their pets being administered general anesthesia. We can assure you that modern anesthesia is generally quite safe; to further lower any risk, we perform a physical examination and run blood work ahead of time to catch any underlying health issues. In addition, we follow a specific anesthetic protocol, including monitoring vital signs during the procedure, to ensure the safety of our patients.</p>
            <p>We begin most general anesthetic procedures by administering a sedative to help the pet relax and decrease any anxiety and pain. We then administer an intravenous drug to provide complete anesthesia and place a breathing tube into the patient's trachea (windpipe). To maintain the state of unconsciousness, we deliver a gas anesthetic in combination with oxygen through the breathing tube.</p>
            <p>Please contact us if you have any questions or concerns about your pet receiving general anesthesia or about the procedure for which your pet is scheduled.</p>
          </>
        )
      },
      {
        image: 'https://images.unsplash.com/photo-1623387641168-d9804dd9d10e?auto=format&fit=crop&q=80',
        title: 'LOCAL ANESTHESIA',
        content: (
          <>
            <p>If your pet is having a minor surgical or diagnostic procedure performed, we sometimes use a local anesthetic to help control pain. For example, when we perform a biopsy (in which a small portion of tissue is surgically removed so it can be examined), we often use a local anesthetic. Local anesthetics cause a loss of sensation in the area where the procedure is being performed. We sometimes use a sedative and/or anxiolytic (anti-anxiety medication) in combination with the local anesthetic to keep pets calm during a procedure.</p>
            <p>Please contact us if you have any questions or concerns about your pet receiving local anesthesia or about the procedure for which your pet is scheduled.</p>
          </>
        )
      }
    ]
  },
  '#nutritional-counseling': {
    title: 'Nutritional Counseling',
    breadcrumb: 'Nutritional Counseling',
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80',
        title: 'GIANT BREEDS',
        content: (
          <>
            <p>Giant breeds such as Great Danes, Irish wolfhounds, and giant schnauzers have unique dietary requirements. Very few commercial puppy foods offer the ideal mix of calcium, energy, and protein levels that these breeds need. We can provide you with feeding recommendations that will encourage your dog's maximum growth potential without causing developmental problems. For added convenience, we also stock veterinary-approved diets for giant breeds.</p>
            <p>Please don't hesitate to contact us if you have any concerns regarding your dog's nutrition or if you would simply like to discuss this topic with us.</p>
          </>
        )
      },
      {
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80',
        title: 'PUPPIES/KITTENS',
        content: (
          <>
            <p>It's easy to get confused or overwhelmed by all the pet foods on the market. We can help you weed through the choices and find a puppy or kitten food that will meet your growing pet's nutritional needs. We even carry many nutritionally balanced, veterinary-approved brands in our clinic.</p>
            <p>Feel free to ask us for a food recommendation or to contact us with any nutrition questions or concerns you might have.</p>
          </>
        )
      }
    ]
  },
  '#grooming': {
    title: 'Grooming',
    breadcrumb: 'Grooming',
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80',
        title: 'MEDICATED BATHS',
        content: (
          <>
            <p>Medicated baths can help ease many skin conditions in your pet. If he or she suffers from seborrhoea (a noncontagious condition that can cause skin to become dry and flaky or oily and scaly), a medicated bath can help alleviate the itching. Pets with allergies, flea infestations, and other skin issues may also find relief with a medicated bath.</p>
            <p>We can recommend a bath after we've examined your pet and diagnosed the problem. Illnesses unrelated to the skin, such as thyroid disease, can also cause skin problems in pets, so we want to be sure we're treating the root of the problem, not just a symptom. Call us so we can help your pet feel better.</p>
          </>
        )
      }
    ]
  },
  '#flea-and-tick-prevention': {
    title: 'Flea Prevention and Control',
    breadcrumb: 'Flea Prevention and Control',
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80',
        content: (
          <>
            <p>Fleas can cause problems for pets ranging from minor to life-threatening. Not only can these parasites cause severe itching, irritation, and allergies, but they can also transmit tapeworms and diseases. Fleas can infest dogs, cats, ferrets, mice, and rats. And fleas don't just stay on pets; they can bite people, too. For more information, contact us or see the flea article in the Pet Health Library on our site.</p>
            <p>You don't want these blood-sucking parasites on your pet or in your home. We can help keep them away or help you get rid of them if they've already found their way inside. Call us to find out how to eliminate and control fleas or to start your pet on a preventive today.</p>
          </>
        )
      }
    ]
  },
  '#heartworm-prevention': {
    title: 'Heartworm Prevention',
    breadcrumb: 'Heartworm Prevention',
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1623387641168-d9804dd9d10e?auto=format&fit=crop&q=80',
        content: (
          <>
            <p>When they bite, mosquitoes can transmit heartworm infection. And those heartworms can wreak havoc on your dog or cat. These parasites can severely and sometimes fatally damage the heart, lungs, and blood vessels. Some pets may not show any signs of infection; in those that do, symptoms can vary widely.</p>
            <p>In dogs, signs of heartworm disease can range from coughing, fatigue, and weight loss to difficulty breathing and a swollen abdomen (caused by fluid accumulation from heart failure). Canine heartworm infection can also lead to a life-threatening complication called "caval syndrome" (a form of liver failure); without prompt surgical intervention, this condition usually causes death.</p>
            <p>Although often thought to not be susceptible to heartworm infection, cats can indeed get heartworms. Cats can suffer from a syndrome referred to as heartworm-associated respiratory disease (HARD); the symptoms can be subtle and may mimic those of asthma or allergic bronchitis. Signs of respiratory distress, such as rapid or difficult breathing, wheezing, and panting, are common. Other symptoms include coughing, vomiting (typically unrelated to eating), and loss of appetite or weight. Heartworm infection is more difficult to diagnose in cats than it is in dogs.</p>
            <p>Treatment for heartworm infection is far more expensive than prevention—and it can actually kill your dog. There is no approved treatment for cats. Some cats spontaneously rid themselves of the infection; others might not survive it. And even one or two adult heartworms in a cat can cause serious problems.</p>
            <p>Fortunately, there's a way to keep your dog or cat safe: by administering monthly heartworm preventives. Most heartworm medications also protect your pet against other parasites, such as roundworms, hookworms, whipworms, ear mites, fleas, and ticks. We can recommend a regimen of prevention for your pet.</p>
          </>
        )
      }
    ]
  },
  '#wellness-vaccination': {
    title: 'Wellness and Vaccination Programs',
    breadcrumb: 'Wellness and Vaccination Programs',
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80',
        title: 'PUPPY WELLNESS',
        content: (
          <>
            <p>Congratulations on your new puppy! Thank you for choosing us to help protect and care for your new addition to your family.</p>
            <p>Our puppy wellness program is designed to help get your puppy started on the right path to a long and healthy life. The first few months are a critical period in your puppy's development, and we can give you the support and tools necessary to help him or her grow into a well-mannered, healthy dog, including information and advice on nutrition, training, behaviour, and socialization.</p>
            <p>Schedule your puppy for his or her first exam as soon as possible. Until your puppy has received a series of vaccines, he or she is susceptible to many serious but preventable diseases. We will vaccinate your new dog against rabies, distemper, and parvovirus, among other diseases. Your puppy will also need to be tested and treated for parasites, which are common in young dogs.</p>
            <p>Most puppies have roundworms, which are intestinal worms that can cause vomiting, diarrhea, and other gastrointestinal signs (although dogs can have worms without showing any symptoms). It is important for puppies to be treated for roundworms, not only to rid them of the infection but also to prevent you and the rest of your family from becoming infected. Roundworms are a zoonotic parasite, which means they can be transmitted from pets to people. By ensuring that your puppy is treated, you can keep your entire family safe from these and other parasites.</p>
            <p>We look forward to meeting your new puppy! Schedule your appointment today.</p>
          </>
        )
      },
      {
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80',
        title: 'KITTEN WELLNESS',
        content: (
          <>
            <p>Congratulations on your new kitten! Thank you for choosing us to help protect and care for your new addition to your family.</p>
            <p>Our kitten wellness program is designed to help get your kitten started on the right path to a long and healthy life. The first few months are a critical period in your kitten's development, and we can give you the support and tools necessary to help him or her grow into a well-mannered, healthy cat, including information and advice on nutrition, litterbox training, and behaviour.</p>
            <p>Schedule your kitten for his or her first exam as soon as possible. Until your kitten has received a series of vaccines, he or she is susceptible to many serious but preventable diseases. We will vaccinate your new pet against rabies and panleukopenia (distemper). Depending on your cat's risk, we may also advise vaccinating him or her against other diseases, such as feline leukemia virus (FeLV) and feline immunodeficiency virus (FIV). In addition, your kitten will need to be tested and treated for parasites, which are common in young cats.</p>
            <p>Most kittens have roundworms, which are intestinal worms that can cause coughing, weight loss, and a potbellied appearance in cats (although they may not cause any symptoms). It is important for kittens to be treated for roundworms, not only to help rid them of the infection but also to prevent you and the rest of your family from becoming infected. Roundworms are a zoonotic parasite, which means they can be transmitted from pets to people. By ensuring that your kitten is treated, you can keep your entire family safe.</p>
            <p>We look forward to meeting your new kitten! Schedule your appointment today.</p>
          </>
        )
      },
      {
        image: 'https://images.unsplash.com/photo-1537151608804-ea6f117398b0?auto=format&fit=crop&q=80',
        title: 'ADULT PET WELLNESS',
        content: (
          <>
            <p>Bringing your pet in for an annual diagnostic and wellness checkup can help reassure you that your dog or cat is healthy or help us detect hidden diseases or conditions early. Early detection can improve the prognosis of many diseases, keep medical costs down, and help your pet live longer. Many dogs and cats are good at hiding signs that something is wrong, so subtle changes in their health or behaviour might be easy to overlook. And, depending on the disease, some pets don't show any symptoms.</p>
            <p>Dogs and cats age quicker than humans, so it is even more crucial for our companion animals to receive regular exams. In addition, the risks of arthritis, cancer, diabetes, heart disease, hormone disorders, and kidney and liver problems all increase with age.</p>
            <p>During your pet's wellness exam, we will perform a physical assessment, checking your dog or cat from nose to tail. We will also make sure your pet receives appropriate vaccinations and preventives. We will perform a diagnostic workup, which may include blood, faecal, and urine tests to check for parasites and underlying diseases. We may also recommend that your pet receive dental care.</p>
            <p>When your pet is nearing his or her senior years, we will recommend a baseline exam and diagnostic workup so we'll know what's normal for your pet. This will enable us to keep track of any changes.</p>
            <p>Please let us know if you've noticed any physical or behavioural changes in your pet, as well as any other concerns you might have.</p>
            <p>Call us today to schedule your pet's exam! If you have any questions about our adult wellness program, please let us know.</p>
          </>
        )
      },
      {
        image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80',
        title: 'SENIOR PET WELLNESS',
        content: (
          <>
            <p>As dogs and cats get older, they need more attention and special care. Our senior wellness program can help your pet remain fit and healthy as he or she ages and help us catch any potential problems earlier, when they're easier to treat or manage. Regular veterinary exams can actually help your pet live longer, too!</p>
            <p>Diagnosing diseases and certain conditions early is important throughout a pet's life, but it becomes even more critical when your dog or cat enters his or her senior years. The risks of arthritis, cancer, diabetes, heart disease, hormone disorders, and kidney and liver problems all increase with age. In addition, dogs and cats may not show any signs of even serious diseases until they are advanced.</p>
            <p>Senior status varies depending on your pet's breed and size. Smaller dogs tend to live longer than larger dogs, and cats generally live longer than dogs. We can help you determine what life stage your pet is in.</p>
            <p>Before your dog or cat reaches senior status, we recommend that you bring your pet in for a baseline exam and diagnostic workup. This will give us a record of what's normal for your pet so we can keep track of any changes. In most cases, we suggest this checkup for when your dog turns 7 years of age or your cat turns 8 years of age. Thereafter, your senior pet will benefit from more frequent veterinary exams and diagnostic testing.</p>
            <p>We can treat many symptoms that are commonly attributed to age, including those associated with cognitive dysfunction syndrome (similar to Alzheimer's in humans). We can also improve your pet's quality of life in many ways: by identifying and preventing or reducing pain, recommending a nutrition and exercise plan, and suggesting environmental modifications.</p>
            <p>We will tailor a senior wellness plan to your pet's individual needs. If you have any questions, we can discuss our senior wellness program in more detail. Call us today to schedule your pet's exam!</p>
          </>
        )
      }
    ]
  },
  '#skin-problems': {
    title: 'Dermatology (Skin)',
    breadcrumb: 'Dermatology (Skin)',
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80',
        content: (
          <>
            <p>Skin problems are common in dogs and cats and can be caused by hormonal disorders, allergies, infections, or parasites such as fleas and mites. These issues can be difficult to treat and should be addressed promptly.</p>
            <p>We can often diagnose a skin problem by simply examining your pet. Some dermatologic diseases or conditions do require additional diagnostic procedures to ensure a correct diagnosis. Depending on your pet's symptoms and the results of our physical exam, we may run blood work or perform a urinalysis, skin scraping, or biopsies.</p>
            <p>Contact us if you notice your dog or cat scratching excessively or if he or she develops any bare patches, scabs, scaling, redness, inflammation, lumps, or bumps.</p>
          </>
        )
      }
    ]
  },
  '#soft-tissue-surgery': {
    title: 'Soft Tissue Surgery',
    breadcrumb: 'Soft Tissue Surgery',
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1537151608804-ea6f117398b0?auto=format&fit=crop&q=80',
        content: (
          <>
            <p>We perform many types of soft tissue surgeries at our clinic. Soft tissue surgeries are those that are not associated with bone. These surgeries can provide many benefits to pets.</p>
            <p>Probably the most common soft tissue surgery performed on pets is the removal of masses, or lumps. Most of these masses, once removed and tested, are found to be benign (nonharmful); however, occasionally they are more serious. Early removal and accurate diagnosis of a lump is necessary to improve the outcome in your pet if the mass is cancerous.</p>
            <p>If your dog suffers from frequent ear infections, surgical intervention can reduce their occurrence by improving airflow into the ear canal.</p>
            <p>Surgery can also help resolve several problems related to the eyes. Tearing in your pet's eyes can mean an infection is present or may be a sign that the cornea (outer layer of the eye) has been damaged. Surgery may allow the cornea to heal faster with less scarring, improving your pet's ability to see. In some pets, the eyelashes may actually damage the cornea. Surgical intervention improves comfort in these pets, reduces the chances of corneal scarring, and enhances the pet's vision in the long term.</p>
            <p>Please contact us if you'd like to discuss how soft tissue surgery might be able to help your pet.</p>
          </>
        )
      }
    ]
  },
  '#deworming': {
    title: 'Deworming',
    breadcrumb: 'Deworming',
    sections: [
      {
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80',
        content: (
          <>
            <p>Intestinal parasites are a common problem in both dogs and cats. They can cause a variety of symptoms, including diarrhea, vomiting, weight loss, and a dull coat. Some parasites can even be transmitted to humans.</p>
            <p>We recommend regular deworming for all pets, especially puppies and kittens, who are more susceptible to infection. Our veterinarians will recommend a deworming schedule based on your pet's age, lifestyle, and risk factors.</p>
            <p>If you suspect your pet has worms, please contact us to schedule an appointment. We can perform a fecal exam to identify the specific parasite and prescribe the appropriate treatment.</p>
          </>
        )
      }
    ]
  }
};
