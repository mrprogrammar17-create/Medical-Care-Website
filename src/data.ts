/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Doctor, Testimonial, FAQ, ProcessStep } from './types';

export const SERVICES: Service[] = [
  {
    id: 'general-medicine',
    name: 'General Medicine',
    shortDescription: 'Comprehensive healthcare consulting, preventative medicine, physical checkups, and disease management tailored to your long-term health.',
    longDescription: 'Our General Medicine division is the cornerstone of PrimeHealth Center. We offer meticulous first-line treatment, full body analysis, systemic diagnostics, preventative healthcare mappings, immunization advisories, and critical care screening programs. Backed by state-of-the-art diagnostic utilities, our general practitioners focus on holistic wellness and precise disease detection.',
    category: 'Primary Care',
    iconName: 'Activity',
    image: 'https://tse1.mm.bing.net/th/id/OIP.Ul2H9vdeeMurqQC_AvlNOQHaEO?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    specialistName: 'Dr. Elena Rostova',
    specialistRole: 'Chief of Family Medicine',
    priceGuide: 'Consultant fee: $80 - $150',
    location: 'Wing A, Floor 1, Suite 102',
    features: [
      'Comprehensive annual physical examinations',
      'Hypertension & diabetes management schemes',
      'Immunizations & personalized lifestyle planning',
      'Early cancer and critical illness screenings'
    ]
  },
  {
    id: 'cardiology',
    name: 'Cardiology',
    shortDescription: 'Advanced cardiovascular care for heart health, utilizing state-of-the-art diagnostic screening and tailored treatment plans.',
    longDescription: 'The PrimeHealth Cardiovascular Institute offers stellar clinical diagnostics, diagnostic catheterizations, advanced ECG tests, structural heart analyses, echocardiography, and vascular mapping. We utilize modern medical lasers, non-invasive imaging systems, and custom therapeutic procedures to diagnose, recover, and preserve heart functionality.',
    category: 'Cardiovascular Care',
    iconName: 'Heart',
    image: 'https://tse2.mm.bing.net/th/id/OIP.R4w9_zFjvm7eD6BATD-rQgHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    specialistName: 'Dr. Marcus Vance',
    specialistRole: 'Sr. Consultant Cardiologist',
    priceGuide: 'Consultant fee: $140 - $240',
    location: 'Wing C, Floor 3, Suite 304',
    features: [
      'Contrast-enhanced stress echocardiology',
      'Coronary arterial classification scanning',
      '24/7 holter digital monitor tracking',
      'Personalized cardiac rehabilitation guidance'
    ]
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    shortDescription: 'Compassionate, age-appropriate medical treatment for children from newborn infancy up to adolescence.',
    longDescription: 'PrimeHealth Pediatrics provides a warm, comforting environment for child growth, development checkups, nutrition diagnostics, behavioral counseling, and early clinical interventions. We handle juvenile vaccinations, childhood asthma schemes, and digestive wellness trackers with a gentle, patient-first methodology that alleviates children and parents alike.',
    category: 'Child Care',
    iconName: 'Baby',
    image: 'https://tse4.mm.bing.net/th/id/OIP.Z3fzJVSxOg5vbX9L6yDICQHaGC?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    specialistName: 'Dr. Emma Stone',
    specialistRole: 'Pediatric Specialist Director',
    priceGuide: 'Consultant fee: $90 - $160',
    location: 'Wing B, Floor 2, KidSuite 201',
    features: [
      'Newborn and infant evolutionary tracking',
      'Asthma & childhood allergy mapping',
      'Juvenile immunization management',
      'Growth & pediatric behavioral consultation'
    ]
  },
  {
    id: 'dental-care',
    name: 'Dental Care',
    shortDescription: 'Premium restorative, aesthetic, and aesthetic dentistry services driven by modern pain-free digital setups.',
    longDescription: 'Experience luxury dental diagnostics at PrimeHealth. From cosmetic veneers and high-durability zirconia implants to painless laser tooth alignment and deep periodontal hygiene, our clinical dentists operate with state-of-the-art digital dental imaging and absolute attention to patient comfort.',
    category: 'Oral Health',
    iconName: 'Smile',
    image: 'https://tse1.mm.bing.net/th/id/OIP.t-sWcJYaDvb659uFB7KoQAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    specialistName: 'Dr. Liam O\'Connor',
    specialistRole: 'Lead Cosmetic Orthodontist',
    priceGuide: 'Consultant fee: $75 - $130',
    location: 'Wing A, Floor 2, DentClinic 211',
    features: [
      'Digital 3D oral intraoral design scanning',
      'Pain-free laser cavity fillings & extractions',
      'Cosmetic smile realignment & teeth design',
      'Root canal and therapeutic crown placement'
    ]
  },
  {
    id: 'neurology',
    name: 'Neurology',
    shortDescription: 'In-depth diagnostics and sophisticated therapies for complex neurological and nervous system disorders.',
    longDescription: 'Our Neurology Center operates on the leading edge of neuroscience. We diagnose and treat migraine syndromes, spinal afflictions, peripheral nerve lesions, and muscular dystrophies. Supported by next-gen MRI digital interfaces, electroencephalography (EEG), and high-resolution nerve conduction mapping, our therapies are individual-focused and clinically verified.',
    category: 'Neuroscience',
    iconName: 'Brain',
    image: 'https://wallpaperaccess.com/full/2089806.jpg',
    specialistName: 'Dr. Alexander Wu',
    specialistRole: 'Head of Neuro-Diagnostics',
    priceGuide: 'Consultant fee: $160 - $280',
    location: 'Wing C, Floor 4, NeuroScan 401',
    features: [
      'High-resolution multi-sequence MRI scan analysis',
      'Digital EEG & cortical nerve transmission maps',
      'Therapeutic stroke-preventative mappings',
      'Comprehensive chronic headache therapy'
    ]
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    shortDescription: 'Expert surgical and rehabilitative care for bone, joint, ligamental, muscular, and spinal conditions.',
    longDescription: 'PrimeHealth Orthopedics targets mechanical movement restoration and muscle stabilization. We execute microscopic joint surgeries, complex spinal alignments, athletic recovery processes, ligament reattachments, and custom physical training schemes to return patients to active, healthy lifestyles swiftly.',
    category: 'Bone & Joint Health',
    iconName: 'Shield',
    image: 'https://th.bing.com/th/id/R.0720f52cd282b961bd087ce639e17cb1?rik=DZ9eL%2ftUtdumeg&pid=ImgRaw&r=0',
    specialistName: 'Dr. Sarah Jenkins',
    specialistRole: 'Sr. Orthopedic Surgeon',
    priceGuide: 'Consultant fee: $135 - $220',
    location: 'Wing B, Floor 1, RehabArea 110',
    features: [
      'Minimally invasive arthroscopic joint diagnostics',
      'Rheumatism & major joint cartilage therapies',
      'Clinical sports injury rehabilitation programs',
      'Spinal disk decompression treatments'
    ]
  },
  {
    id: 'emergency-services',
    name: 'Emergency Care',
    shortDescription: 'Fast, high-precision immediate response critical medical services available 24/7 on-call year round.',
    longDescription: 'Our state-of-the-art Level-I Trauma Emergency Care division is equipped with smart monitoring setups, rapid cardiac defibrillators, ventilation life supports, and immediate operating facilities. Our trauma specialists and on-site paramedics operate in perfect unison to provide exceptional clinical responses when seconds crucial.',
    category: 'Acute Care',
    iconName: 'Ambulance',
    image: 'https://th.bing.com/th/id/R.6445480bd96141746f983fa5ec56bc59?rik=c8k%2betWWRdT7aA&riu=http%3a%2f%2fwww.weavervillefamilymed.com%2fwp-content%2fuploads%2f2019%2f04%2femergency-services.jpg&ehk=aeobxi%2f%2f1I5qjYNEjIjxAJPo8qzELxXiGzRZlTOl4n8%3d&risl=&pid=ImgRaw&r=0',
    specialistName: 'Dr. Robert Carter',
    specialistRole: 'Chief of Trauma & Emergency',
    priceGuide: 'Urgent Care: Covered by Emergency Tier',
    location: 'Wing D, Floor Ground, Critical Care Room',
    features: [
      '24/7 immediate trauma triage center',
      'State-of-the-art life support ventilation rigs',
      'Paramedic telemetry integration for in-transit prep',
      'On-site chemical & toxicity antidote unit'
    ]
  },
  {
    id: 'telemedicine',
    name: 'Telemedicine',
    shortDescription: 'Direct, secure virtual consulting system using high-definition voice and video diagnostic capabilities.',
    longDescription: 'In today’s connected world, PrimeHealth Telemedicine bridges clinical excellence with the security of your home. Patient queries, medical prescription reassessments, mental stress consultations, dermatological photographic scans, and physical guidance sessions occurred inside a fully secure, HIPAA-compliant patient communication video panel.',
    category: 'Remote Health',
    iconName: 'Video',
    image: 'https://tse1.mm.bing.net/th/id/OIP.KPXPVOyvwZd8QHcbfnB9bQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    specialistName: 'Dr. Sylvia Vance',
    specialistRole: 'Telehealth Clinical Coordinator',
    priceGuide: 'Consultant fee: $55 - $95',
    location: 'Virtual Portal (PrimeHealth Online Mobile)',
    features: [
      'Fully encrypted virtual medical communication channels',
      'Immediate smart digital medical prescription delivery',
      'Specialist lab result briefing sessions',
      'Wearable bio-tracker status upload integration'
    ]
  },
  {
    id: 'laboratory-testing',
    name: 'Laboratory Testing',
    shortDescription: 'Precise automated bio-analysis, cellular screening, and pathology reviews reporting same-day diagnostics.',
    longDescription: 'Equipped with automated robotic centrifuges, DNA spectral analyzers, and high-performance blood cell diagnostic equipment, PrimeHealth Laboratories guarantees absolute clinical precision. Our full pathology spectrum supports instant cellular mapping, immunological checks, lipid profiles, and diagnostic blood screens with 99.9% accuracy.',
    category: 'Diagnostic Testing',
    iconName: 'FlaskConical',
    image: 'https://tse1.mm.bing.net/th/id/OIP.NiTwdqkSo3Lr8KQu9XGLYAHaEp?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    specialistName: 'Dr. Gregory House',
    specialistRole: 'Director of Advanced Pathology',
    priceGuide: 'Test panel: $35 - $190',
    location: 'Wing C, Floor Ground, Central Lab',
    features: [
      'Automated high-speed blood panel assays',
      'Onco-genetic screening & cellular pathology checks',
      'Comprehensive food allergy and peptide mapping',
      'Fast-track biochemical profiling with cloud reports'
    ]
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Elena Rostova',
    role: 'Chief of General Medicine',
    specialty: 'Family & Preventative Medicine',
    rating: 4.9,
    patientsCount: 14000,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&h=300&q=80',
    availability: 'Mon, Wed, Fri (9:00 AM - 4:00 PM)'
  },
  {
    id: '2',
    name: 'Dr. Marcus Vance',
    role: 'Head of Cardiology',
    specialty: 'Interventional Cardiology',
    rating: 5.0,
    patientsCount: 8800,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&h=300&q=80',
    availability: 'Mon, Tue, Thu (10:00 AM - 5:00 PM)'
  },
  {
    id: '3',
    name: 'Dr. Emma Stone',
    role: 'Chief Pediatrician',
    specialty: 'Pediatric Endocrinology',
    rating: 4.8,
    patientsCount: 12500,
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=300&h=300&q=80',
    availability: 'Tue, Wed, Sat (8:30 AM - 2:00 PM)'
  },
  {
    id: '4',
    name: 'Dr. Sarah Jenkins',
    role: 'Sr. Orthopedic Surgeon',
    specialty: 'Arthroplasty & Spinal Surgery',
    rating: 4.9,
    patientsCount: 9400,
    image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=300&h=300&q=80',
    availability: 'Wed, Thu, Fri (1:00 PM - 6:00 PM)'
  },
  {
    id: '5',
    name: 'Dr. Alexander Wu',
    role: 'Chief of Neurology',
    specialty: 'Clinical Neurophysiology',
    rating: 4.93,
    patientsCount: 6200,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&h=300&q=80',
    availability: 'Mon, Thu (9:00 AM - 3:00 PM)'
  },
  {
    id: '6',
    name: 'Dr. Liam O\'Connor',
    role: 'Director of Orthodontics',
    specialty: 'Cosmetic & Restorative Dentistry',
    rating: 4.87,
    patientsCount: 11000,
    image: 'https://images.unsplash.com/photo-1637059824899-a441006a6875?auto=format&fit=crop&w=300&h=300&q=80',
    availability: 'Tue, Fri, Sat (10:00 AM - 4:00 PM)'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    patientName: 'Eleanor Vance',
    age: 42,
    condition: 'Cardiac Surgery Recovery',
    comment: 'The cardiac support team at PrimeHealth Center is genuinely outstanding. From my Initial diagnosis to post-operation follow-ups, they were informative, caring, and professional. My recovery was stellar and pain-free.',
    rating: 5,
    date: 'May 14, 2026',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 't2',
    patientName: 'Richard Sterling',
    age: 58,
    condition: 'Spinal Disc Realignment',
    comment: 'Dr. Sarah Jenkins and her clinic team changed my life. I was struggling with chronic sciatica for six years. Following a minimally invasive alignment, I can play golf and lift my grandchildren with zero pain.',
    rating: 5,
    date: 'April 20, 2026',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 't3',
    patientName: 'Maya Patel',
    age: 29,
    condition: 'Dental Reconstruction & Veneers',
    comment: 'I can\'t stop smiling! Dr. Liam O\'Connor designed my smile so meticulously. The dental treatment clinic has virtual reality screens that completely distract you. It felt like a premium wellness lounge.',
    rating: 5,
    date: 'June 02, 2026',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 't4',
    patientName: 'Charles Harrison',
    age: 35,
    condition: 'Chronic Migraine Management',
    comment: 'Under Dr. Alexander Wu\'s neuro-treatment schema, my severe migraines decreased from fifteen episodes a month down to just one mild occurrence. The clinic technology is futuristic and the administrative staff is incredibly helpful.',
    rating: 5,
    date: 'June 18, 2026',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'f1',
    question: 'How do I book an appointment with a specialized doctor?',
    answer: 'You can easily request a consultation using our online booking portal. Simply head to the "Appointments & Contact" tab, fill out your patient details, select the respective clinical department, choose your preferred timing, and click "Submit Book Appointment". An immediate confirmation code will appear, alongside an SMS and Email notification with prepare instruction guidelines.',
    category: 'Appointments'
  },
  {
    id: 'f2',
    question: 'What measures do you implement to secure patient medical records?',
    answer: 'At PrimeHealth Center, we employ military-grade, SOC2 compliant, and HIPAA certified relational encryption schemas for our databases. No patient medical telemetry is exposed, and all inter-office medical files transfer over point-to-point encrypted layers.',
    category: 'Privacy & Security'
  },
  {
    id: 'f3',
    question: 'Do you accept major national and global medical insurance?',
    answer: 'Absolutely. PrimeHealth Center works with over 45 major health insurance corporations, including BlueCross, Aetna, Cigna, UnitedHealthcare, and international premium packages. Before your consultation, you can upload your policy details during registration or call our billing suite directly.',
    category: 'Insurance & Billing'
  },
  {
    id: 'f4',
    question: 'What is your refund or cancellation guidelines for planned consultations?',
    answer: 'We request that appointment cancellations occur at least 24 hours prior to the scheduled time. Cancellations done within the window can be easily rescheduled for active slots with no supplementary penalties.',
    category: 'Appointments'
  },
  {
    id: 'f5',
    question: 'Can I do a telehealth consultation for all treatment departments?',
    answer: 'Most chronic conditions, medical report reviews, dermatological imaging checks, family therapy followups, and nutritional counseling fit into our premium Telemedicine video panel perfectly. However, physical diagnostic operations, trauma-care, emergency procedures, and radiological scans require on-site hospital attendance.',
    category: 'Clinics & Tech'
  },
  {
    id: 'f6',
    question: 'Where is the prime trauma suite located, and does it require pre-calls?',
    answer: 'Our Level-I Emergency Care Trauma suite is open 24 hours a day, 7 days a week, with dedicated ambulance lanes located on the ground floor of Wing D. Pre-calls are not required, but emergency medical dispatch can sync patient telemetry directly with the trauma rooms in-transit if you dial our emergency hotline +1 (800) PRIMEHEALTH.',
    category: 'Emergency'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    title: 'Easy Online Appointment',
    description: 'Provide your credentials, preferred clinic department, and timing slot. Receive a secure digital booking receipt instantly.',
    duration: 'Takes 5 minutes'
  },
  {
    id: 2,
    title: 'Expert Medical Consult',
    description: 'Meet your designated medical specialist in our quiet, high-end luxury clinic setting or via the telemedicine console.',
    duration: 'Consultation: 30-45 mins'
  },
  {
    id: 3,
    title: 'Automated Lab Diagnosis',
    description: 'Benefit from on-site laboratories utilizing ultra-precise genetic, cellular, and digital imaging diagnosis workflows.',
    duration: 'Results in 2-4 hours'
  },
  {
    id: 4,
    title: 'Personalized Treatment',
    description: 'Get an individualized recovery regime, digital healthcare guidelines, and modern pharmaceutical assistance plans.',
    duration: 'Individually tailored'
  },
  {
    id: 5,
    title: 'Comprehensive Recovery',
    description: 'Enjoy ongoing health reviews, smart wearable bio-tracking synchronizations, and dedicated wellness advice programs.',
    duration: 'Continual support'
  }
];
