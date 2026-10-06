export type Language = 'en' | 'fr';

export const translations: Record<string, { en: string; fr: string }> = {
  // ==========================================
  // NAVIGATION & HEADER
  // ==========================================
  nav_home: { en: 'Home', fr: 'Accueil' },
  nav_about: { en: 'About Us', fr: 'À Propos' },
  nav_doctor: { en: 'Meet Doctor', fr: 'Dr. Ntongsi' },
  nav_services: { en: 'Services', fr: 'Nos Services' },
  nav_gallery: { en: 'Gallery', fr: 'Galerie' },
  nav_testimonials: { en: 'Testimonials', fr: 'Témoignages' },
  nav_blog: { en: 'Blog', fr: 'Blog' },
  nav_contact: { en: 'Contact', fr: 'Contact' },
  nav_call_clinic: { en: 'Call Clinic', fr: 'Appeler la Clinique' },
  nav_book_appointment: { en: 'Book Appointment', fr: 'Prendre Rendez-vous' },
  nav_hours: { en: 'Mon - Sat: 8:30am - 4:00pm', fr: 'Lun - Sam: 8h30 - 16h00' },
  nav_location: { en: '1 council market, Bamenda, Cameroon', fr: '1 council market, Bamenda, Cameroun' },
  nav_phone_lines: { en: 'Direct Business Lines (Tap to Call)', fr: 'Lignes Directes (Touchez pour appeler)' },
  nav_call_now: { en: 'Call Now', fr: 'Appeler' },
  nav_cancel: { en: 'Cancel', fr: 'Fermer' },
  nav_tap_to_call: { en: 'Tap any business number to call directly:', fr: 'Touchez un numéro pour appeler directement :' },
  nav_lang_toggle: { en: 'FR', fr: 'EN' },
  nav_lang_name: { en: 'Français', fr: 'English' },

  // Service Dropdown Items
  nav_serv_checkups: { en: 'Dental Checkups & Cleaning', fr: 'Consultations & Détartrage' },
  nav_serv_scaling: { en: 'Scaling & Polishing', fr: 'Détartrage & Polissage' },
  nav_serv_fillings: { en: 'Teeth Fillings & Restorations', fr: 'Plombages & Obturations' },
  nav_serv_rootcanal: { en: 'Root Canal Therapy', fr: 'Traitement de Canal' },
  nav_serv_orthodontics: { en: 'Braces & Orthodontics', fr: 'Orthodontie & Bagues' },
  nav_serv_whitening: { en: 'Laser Teeth Whitening', fr: 'Blanchiment Dentaire' },
  nav_serv_implants: { en: 'Dental Implants & Crowns', fr: 'Implants & Couronnes' },

  // ==========================================
  // HOME HERO
  // ==========================================
  hero_badge: { en: 'Premium Cosmetic & Family Dentistry', fr: 'Dentisterie Esthétique & Familiale de Référence' },
  hero_title_1: { en: 'Experience Comprehensive', fr: 'Découvrez des Soins Dentaires' },
  hero_title_2: { en: 'Dental Care at Oxy-Dental Clinic', fr: 'd’Excellence à Oxy-Dental Clinic' },
  hero_desc: {
    en: 'From smile makeovers to everyday oral wellness, OXY-DENTAL CLINIC delivers luxury dental care with precision technology, calm comfort, and a refined patient experience in Bamenda, Cameroon.',
    fr: 'De la métamorphose de votre sourire aux soins bucco-dentaires quotidiens, OXY-DENTAL CLINIC offre des soins d’exception avec des technologies de précision et un confort absolu à Bamenda, Cameroun.'
  },
  hero_btn_book: { en: 'Book Appointment', fr: 'Prendre Rendez-vous' },
  hero_btn_services: { en: 'Our Services', fr: 'Découvrir Nos Soins' },

  // Milestone Banner
  milestone_badge: { en: 'Pain-Free Dental Clinic • Bamenda', fr: 'Clinique Dentaire Sans Douleur • Bamenda' },
  milestone_heading_1: { en: 'Creating Healthier Smiles With', fr: 'Sublimer Votre Sourire avec' },
  milestone_heading_2: { en: 'Expertise & Care', fr: 'Expertise & Douceur' },
  milestone_desc: {
    en: 'Backed by over three decades of clinical leadership in odontostomatology, OXY-DENTAL CLINIC combines gentle anesthesia, digital diagnostics, and international sterilization standards.',
    fr: 'Fort de plus de trois décennies de leadership en odontostomatologie, OXY-DENTAL CLINIC associe anesthésie douce, diagnostics numériques et normes internationales de stérilisation.'
  },
  stat_years: { en: 'Years Experience', fr: 'Années d’Expérience' },
  stat_years_sub: { en: 'Since 1991 Doctorate', fr: 'Doctorat depuis 1991' },
  stat_root_canals: { en: 'Successful Root Canals', fr: 'Traitements de Racine' },
  stat_root_canals_sub: { en: 'Pain-Free Therapy', fr: 'Soins Sans Douleur' },
  stat_implants: { en: 'Implants & Crowns', fr: 'Implants & Couronnes' },
  stat_implants_sub: { en: 'Lasting Restorations', fr: 'Restaurations Durables' },
  stat_patients: { en: 'Happy Patients', fr: 'Patients Heureux' },
  stat_patients_sub: { en: 'Updated Daily', fr: 'Mis à jour chaque jour' },

  // Modern Facility
  facility_badge: { en: 'Bamenda, Cameroon', fr: 'Bamenda, Cameroun' },
  facility_title_1: { en: 'Where Comfort Meets', fr: 'Où le Confort Rencontre' },
  facility_title_2: { en: 'Our Modern Facility', fr: 'Notre Clinique Moderne' },
  facility_desc: {
    en: 'A serene, anxiety-free clinic environment equipped with advanced digital dental consoles, hospital-grade autoclave sterilization, and patient-first comfort in Bamenda.',
    fr: 'Un environnement serein et apaisant équipé de consoles dentaires numériques de pointe, d’autoclaves hospitaliers et d’un accueil privilégié à Bamenda.'
  },
  feat_sterilization_title: { en: 'Hospital-Grade Sterilization', fr: 'Stérilisation de Niveau Hospitalier' },
  feat_sterilization_desc: { en: 'Class-B autoclave infection control & sterile operatory barrier protocols.', fr: 'Stérilisation en autoclave classe B et barrières stériles strictes.' },
  feat_digital_title: { en: 'Digital Operatory Suites', fr: 'Suites Dentaires Numériques' },
  feat_digital_desc: { en: 'Ergonomic BlueSun chair units with digital monitors & LED curing lamps.', fr: 'Fauteuils ergonomiques BlueSun avec écrans numériques et lampes LED.' },
  feat_anxiety_title: { en: 'Relaxed & Anxiety-Free', fr: 'Atmosphère Relaxante Sans Stress' },
  feat_anxiety_desc: { en: 'Unhurried, calming atmosphere designed to put nervous patients at ease.', fr: 'Ambiance chaleureuse et attentive pour rassurer les patients anxieux.' },

  // First Visit Guide
  first_visit_badge: { en: 'Patient Care Guide', fr: 'Guide du Patient' },
  first_visit_title: { en: 'Your First Visit: What to Expect & What to Bring', fr: 'Votre Première Visite : Ce qu’il faut apporter et à quoi s’attendre' },
  first_visit_sub: { en: 'A smooth, transparent, and 100% gentle dental experience for you and your family at OXY-DENTAL CLINIC.', fr: 'Une consultation fluide, transparente et 100% douce pour vous et votre famille à OXY-DENTAL CLINIC.' },
  step_1_title: { en: '1. What to Bring', fr: '1. Ce qu’il faut apporter' },
  step_1_desc: { en: 'Valid ID, list of current medications or health allergies, and previous X-rays/records if you have them.', fr: 'Pièce d’identité, liste des traitements ou allergies, et vos radiographies antérieures si disponibles.' },
  step_2_title: { en: '2. Arrival & Check-In', fr: '2. Accueil & Enregistrement' },
  step_2_desc: { en: 'Arrive 10 minutes early. Our reception team will register your dental record and make you feel right at home.', fr: 'Arrivez 10 minutes à l’avance. Notre équipe vous accueille et crée votre dossier médical avec soin.' },
  step_3_title: { en: '3. Painless Examination', fr: '3. Consultation & Examen Sans Douleur' },
  step_3_desc: { en: 'Dr. Ntongsi performs a gentle visual and periodontal exam with low-dose digital diagnostics reviewed on-screen.', fr: 'Le Dr. Ntongsi réalise un examen complet et indolore avec radiographie numérique visualisée sur écran.' },
  step_4_title: { en: '4. Transparent Care Plan', fr: '4. Plan de Traitement Transparent' },
  step_4_desc: { en: 'Receive an honest treatment roadmap with clear pricing. We accept Cash, MTN & Orange Mobile Money.', fr: 'Recevez un plan clair sans surprise. Nous acceptons Espèces, MTN & Orange Mobile Money.' },
  painless_safe_badge: { en: 'Painless & Safe', fr: 'Sans Douleur & Sécurisé' },

  // Smile Transformation
  transformation_badge: { en: 'Interactive Smile Transformations', fr: 'Transformations Sourire Interactives' },
  transformation_title_1: { en: 'Real Results.', fr: 'Résultats Réels.' },
  transformation_title_2: { en: 'Remarkable Precision.', fr: 'Précision Remarquable.' },
  transformation_sub: {
    en: 'Slide the interactive cursor below to compare real patient transformations before and after specialized clinical care.',
    fr: 'Glissez le curseur interactif ci-dessous pour comparer les métamorphoses réelles de nos patients avant et après traitement.'
  },
  before_label: { en: 'BEFORE', fr: 'AVANT' },
  after_label: { en: 'AFTER', fr: 'APRÈS' },
  view_full_gallery: { en: 'View Full Smile Transformation Gallery', fr: 'Voir Toute la Galerie des Sourires' },

  // Services Carousel & Highlights
  services_super_badge: { en: 'OXY-DENTAL CLINIC SERVICES', fr: 'SOINS DE LA CLINIQUE OXY-DENTAL' },
  services_heading_1: { en: 'From cosmetic enhancements to everyday wellness,', fr: 'Des soins esthétiques au bien-être quotidien,' },
  services_heading_2: { en: 'experience dentistry perfected.', fr: 'découvrez l’excellence dentaire.' },
  service_read_more: { en: 'View Treatment Details', fr: 'Détails du Traitement' },
  view_all_services: { en: 'Explore All Clinical Services', fr: 'Découvrir Tous Nos Soins' },

  // Doctor Leader Spotlight
  doc_badge: { en: 'Clinical Leadership', fr: 'Direction Médicale' },
  doc_title_1: { en: 'Meet Your Doctor & Clinical Team Leader', fr: 'Rencontrez Votre Chirurgien-Dentiste' },
  doc_name: { en: 'Dr. Ntongsi Didier Joseph', fr: 'Dr. Ntongsi Didier Joseph' },
  doc_credentials: { en: 'Doctorate in Odontostomatology (Volgograd, Russia) • Commander of Cameroon Order of Merit', fr: 'Doctorat en Odontostomatologie (Volgograd, Russie) • Commandeur de l’Ordre du Mérite Camerounais' },
  doc_bio: {
    en: 'Dr. Ntongsi Didier Joseph is the visionary founder and clinical director of OXY-DENTAL CLINIC. With over three decades of clinical practice, he provides gentle, evidence-based dental care with a personalized approach for every patient.',
    fr: 'Le Dr. Ntongsi Didier Joseph est le fondateur et directeur médical d’OXY-DENTAL CLINIC. Avec plus de 30 ans de pratique clinique, il dispense des soins doux, modernes et rigoureux adaptés à chaque patient.'
  },
  doc_read_profile: { en: 'Read Full Doctor Profile & Credentials', fr: 'Consulter le Profil Complet du Médecin' },

  // Reviews Spotlight
  reviews_badge: { en: 'Patient Experiences', fr: 'Avis des Patients' },
  reviews_title_1: { en: 'What Our Patients Say', fr: 'Ce que Disent Nos Patients' },
  reviews_title_2: { en: 'About Their Care', fr: 'sur Leurs Expériences' },
  reviews_sub: { en: 'Read genuine reviews from families, professionals, and international visitors treated at OXY-DENTAL CLINIC.', fr: 'Découvrez les témoignages authentiques de nos patients traités à OXY-DENTAL CLINIC.' },
  reviews_leave_btn: { en: 'Leave a Patient Review', fr: 'Déposer un Avis Patient' },
  reviews_view_all: { en: 'View All Patient Stories', fr: 'Voir Tous les Témoignages' },

  // Blog Spotlight
  blog_badge: { en: 'Treats for Teeth', fr: 'Conseils Bucco-Dentaires' },
  blog_title_1: { en: 'Expert Advice for', fr: 'Conseils d’Experts pour' },
  blog_title_2: { en: 'Every Smile', fr: 'Chaque Sourire' },
  blog_view_all: { en: 'View All Dental Articles', fr: 'Voir Tous les Articles' },
  blog_read_article: { en: 'Read Article', fr: 'Lire l’Article' },
  blog_featured_tag: { en: 'Featured Guide', fr: 'Guide Recommandé' },

  // FAQ
  faq_badge: { en: 'Patient Inquiries', fr: 'Questions Fréquentes' },
  faq_title: { en: 'Frequently Asked Questions', fr: 'Foire Aux Questions (FAQ)' },
  faq_sub: { en: 'Select a topic below to find clear clinical answers about our treatments, pain relief, oral hygiene, and appointments.', fr: 'Sélectionnez un sujet ci-dessous pour trouver des réponses claires sur nos soins, la gestion de la douleur et vos rendez-vous.' },
  faq_tab_general: { en: 'General & Appointments', fr: 'Général & Rendez-vous' },
  faq_tab_painless: { en: 'Painless Dentistry & Comfort', fr: 'Soins Sans Douleur & Confort' },
  faq_tab_hygiene: { en: 'Hygiene, Flossing & Home Care', fr: 'Hygiène & Soins à Domicile' },
  faq_tab_cosmetics: { en: 'Cosmetics, Braces & Implants', fr: 'Esthétique, Bagues & Implants' },
  faq_tab_pediatric: { en: 'Children & Family Timeline', fr: 'Enfants & Soins Familiaux' },
  faq_more_queries: { en: 'Your Queries Not Listed Above?', fr: 'Votre Question ne Figure pas Ci-dessus ?' },
  faq_whatsapp_help: { en: 'Connect on WhatsApp', fr: 'Contacter sur WhatsApp' },

  // Booking Form & Ticket
  booking_card_badge: { en: 'Online Reservation', fr: 'Réservation en Ligne' },
  booking_card_title: { en: 'Schedule Your Visit Online', fr: 'Planifiez Votre Visite en Ligne' },
  booking_card_sub: { en: 'Fill out your details below to secure your appointment time slot.', fr: 'Remplissez vos informations ci-dessous pour réserver votre créneau horaire.' },
  field_first_name: { en: 'First Name', fr: 'Prénom' },
  field_last_name: { en: 'Last Name', fr: 'Nom' },
  field_email: { en: 'Email Address', fr: 'Adresse Email' },
  field_phone: { en: 'Phone Number / WhatsApp', fr: 'Téléphone / WhatsApp' },
  field_service: { en: 'Select Dental Service', fr: 'Sélectionnez le Soin' },
  field_preferred_date: { en: 'Preferred Date', fr: 'Date Souhaitée' },
  field_preferred_time: { en: 'Preferred Time Slot', fr: 'Heure Souhaitée' },
  field_time_hint: { en: 'Choose your preferred hour (e.g. 09:00, 14:30)', fr: 'Choisissez votre heure (ex. 09:00, 14:30)' },
  field_booking_mode: { en: 'Preferred Confirmation Method', fr: 'Mode de Confirmation' },
  mode_online: { en: 'Instant Online Reservation (Automated Notification)', fr: 'Réservation en Ligne Instantanée (Notification Automatique)' },
  mode_whatsapp: { en: 'Direct WhatsApp Contact (+237 677 617 610)', fr: 'Contact WhatsApp Direct (+237 677 617 610)' },
  mode_email: { en: 'Official Email Reservation (oxydentalclinic@gmail.com)', fr: 'Réservation par Email (oxydentalclinic@gmail.com)' },
  field_message: { en: 'Special Requests / Symptoms (Optional)', fr: 'Précisions / Symptômes (Facultatif)' },
  field_submit_btn: { en: 'Confirm Appointment Reservation', fr: 'Confirmer la Réservation' },
  field_submitting: { en: 'Submitting Booking...', fr: 'Envoi en cours...' },

  ticket_badge: { en: 'Appointment Ticket', fr: 'Billet de Rendez-vous' },
  ticket_title: { en: 'Reservation Confirmed!', fr: 'Réservation Confirmée !' },
  ticket_desc: { en: 'Your appointment request has been dispatched to OXY-DENTAL CLINIC.', fr: 'Votre demande de rendez-vous a bien été transmise à OXY-DENTAL CLINIC.' },
  ticket_ref: { en: 'Reference ID', fr: 'Identifiant' },
  ticket_patient: { en: 'Patient Name', fr: 'Nom du Patient' },
  ticket_service: { en: 'Procedure', fr: 'Soin Demandé' },
  ticket_date: { en: 'Date', fr: 'Date' },
  ticket_time: { en: 'Time', fr: 'Heure' },
  ticket_status: { en: 'Status', fr: 'Statut' },
  ticket_status_confirmed: { en: 'Confirmed & Logged', fr: 'Confirmé & Enregistré' },
  ticket_print: { en: 'Print / Save Ticket', fr: 'Imprimer / Enregistrer' },
  ticket_new: { en: 'Book Another Appointment', fr: 'Nouveau Rendez-vous' },

  // ==========================================
  // FOOTER
  // ==========================================
  footer_brand_desc: {
    en: 'Modern, pain-free dentistry in a comfortable environment. We are committed to giving you the brightest, healthiest smile possible.',
    fr: 'Soins dentaires modernes et sans douleur dans un cadre chaleureux. Nous nous engageons à vous offrir le plus beau et le plus sain des sourires.'
  },
  footer_hours_title: { en: 'Opening Hours', fr: 'Heures d’Ouverture' },
  footer_hours_weekdays: { en: 'Mon - Sat: 8:30 AM - 4:00 PM', fr: 'Lun - Sam: 8h30 - 16h00' },
  footer_sunday_closed: { en: 'Sunday: Closed (Emergencies on call)', fr: 'Dimanche : Fermé (Urgences sur appel)' },
  footer_quick_links: { en: 'Quick Links', fr: 'Navigation Rapide' },
  footer_services_title: { en: 'Dental Services', fr: 'Soins Dentaires' },
  footer_contact_title: { en: 'Contact Us', fr: 'Nous Contacter' },
  footer_rights: { en: 'All rights reserved.', fr: 'Tous droits réservés.' },
  footer_privacy: { en: 'Privacy Policy', fr: 'Politique de Confidentialité' },
  footer_terms: { en: 'Terms of Service', fr: 'Conditions d’Utilisation' },

  // ==========================================
  // ABOUT PAGE
  // ==========================================
  about_hero_badge: { en: 'About Us', fr: 'À Propos de Nous' },
  about_hero_title: { en: 'Meet Our Dedicated Team', fr: 'Rencontrez Notre Équipe Dévouée' },
  about_hero_sub: { en: 'OXY-DENTAL CLINIC is built on a simple promise: providing top-tier dental treatments combined with unmatched patient comfort and genuine community outreach.', fr: 'OXY-DENTAL CLINIC repose sur une promesse simple : offrir des soins dentaires d’excellence alliant confort absolu et dévouement envers la communauté.' },
  team_badge: { en: 'Our Team', fr: 'Notre Équipe' },
  team_title_1: { en: 'Friendly Faces,', fr: 'Des Visages Chaleureux,' },
  team_title_2: { en: 'Expert Hands', fr: 'Des Mains Expertes' },
  team_sub: { en: 'Meet our compassionate, highly trained dental surgeons, clinical assistants, and patient coordinators dedicated to your comfort.', fr: 'Découvrez nos chirurgiens-dentistes, assistantes cliniques et coordinateurs dévoués à votre bien-être.' },
  values_badge: { en: 'Our Values', fr: 'Nos Valeurs' },
  values_title: { en: 'What Sets Us Apart', fr: 'Ce qui Nous Distingue' },
  val_1_title: { en: 'Patient-First Care', fr: 'Le Patient au Cœur de Tout' },
  val_1_desc: { en: 'Every treatment plan is personalized to your unique goals, concerns, and comfort level.', fr: 'Chaque plan de traitement est personnalisé selon vos objectifs et votre confort.' },
  val_2_title: { en: 'Excellence in Dentistry', fr: 'Excellence Clinique' },
  val_2_desc: { en: 'We use cutting-edge technology and techniques to deliver the highest quality results.', fr: 'Nous utilisons les technologies de pointe pour garantir des résultats durables et esthétiques.' },
  val_3_title: { en: 'Warm & Welcoming', fr: 'Accueil Bienveillant' },
  val_3_desc: { en: 'From your first call to your final visit, you’ll feel like family at OXY-DENTAL CLINIC.', fr: 'Dès votre premier appel jusqu’à la fin de votre visite, vous êtes accueilli comme un membre de la famille.' },
  humanitarian_badge: { en: 'Social Impact', fr: 'Impact Social' },
  humanitarian_title_1: { en: 'Humanitarian Activities', fr: 'Activités Humanitaires' },
  humanitarian_title_2: { en: 'Towards those in need', fr: 'Au service des plus démunis' },
  humanitarian_desc: { en: 'At OXY-DENTAL CLINIC, our mission extends far beyond the walls of our clinic. Through our structured humanitarian initiatives, we actively deliver hope and healthy smiles to underprivileged communities and correctional facilities (prisons).', fr: 'À OXY-DENTAL CLINIC, notre mission s’étend bien au-delà de la clinique. À travers nos initiatives humanitaires, nous apportons soulagement et sourires dans les prisons et auprès des familles défavorisées.' },
  humanitarian_prison_tag: { en: 'Prison Dental Care Missions', fr: 'Missions Dentaires en Milieu Carcéral' },
  humanitarian_prison_desc: { en: 'Providing free tooth extractions, infection control, and oral health education for inmates across the region.', fr: 'Soins dentaires d’urgence, extractions et prévention bucco-dentaire gratuites auprès des détenus.' },
  humanitarian_community_tag: { en: 'Free Community Screenings', fr: 'Dépistages Communautaires Gratuits' },
  humanitarian_community_desc: { en: 'Organizing periodic community wellness camps to detect oral diseases early in vulnerable families.', fr: 'Organisation de campagnes de dépistage précoce pour les familles défavorisées.' },

  // ==========================================
  // DOCTOR PROFILE
  // ==========================================
  doc_profile_badge: { en: 'Meet the Doctor', fr: 'Rencontrez le Médecin' },
  doc_profile_title: { en: 'Dr. Ntongsi Didier Joseph', fr: 'Dr. Ntongsi Didier Joseph' },
  doc_profile_sub: { en: 'Dental Surgeon • Doctorate in Odontostomatology', fr: 'Chirurgien-Dentiste • Doctorat en Odontostomatologie' },
  doc_profile_exp_badge: { en: '30+ Years Experience', fr: 'Plus de 30 Ans d’Expérience' },
  doc_profile_merit_badge: { en: 'Commander of Order of Merit', fr: 'Commandeur de l’Ordre du Mérite' },
  doc_profile_sidebar_title: { en: 'Professional Profile', fr: 'Profil Professionnel' },
  doc_spec_label: { en: 'Specialties', fr: 'Spécialités' },
  doc_spec_val: { en: 'Cosmetic Restoration, Dental & Maxillofacial Surgery, Cleft Lip & Palate Care', fr: 'Dentisterie Esthétique, Chirurgie Maxillo-Faciale, Prise en charge des Fentes Labio-Palatines' },
  doc_lang_label: { en: 'Languages Spoken', fr: 'Langues Parlées' },
  doc_lang_val: { en: 'English, French, Russian', fr: 'Anglais, Français, Russe' },
  doc_prof_label: { en: 'Profession', fr: 'Profession' },
  doc_prof_val: { en: 'Dental Surgeon', fr: 'Chirurgien-Dentiste' },
  doc_qual_label: { en: 'Qualification', fr: 'Qualification' },
  doc_qual_val: { en: 'Doctorate in Odontostomatology (Doctorat en Odontostomatologie)', fr: 'Doctorat en Odontostomatologie' },
  doc_edu_title: { en: 'Educational Background', fr: 'Parcours Académique' },
  doc_work_title: { en: 'Working Experience', fr: 'Expérience Professionnelle' },
  doc_merit_title: { en: 'Cameroon National Honors & Merits', fr: 'Distinctions Honorifiques Nationales' },

  // ==========================================
  // SERVICES PAGE
  // ==========================================
  services_hero_badge: { en: 'Clinical Excellence & Gentle Care', fr: 'Excellence Clinique & Soins Doux' },
  services_hero_title: { en: 'Dental Care Designed for Every Smile', fr: 'Des Soins Conçus pour Chaque Sourire' },
  services_hero_sub: { en: 'Click on any treatment below to read full procedure details, what to expect, and care guidelines.', fr: 'Cliquez sur n’importe quel traitement ci-dessous pour découvrir la procédure détaillée et les conseils de soins.' },
  service_category_all: { en: 'All Services', fr: 'Tous les Soins' },
  service_category_preventive: { en: 'Preventive & General Care', fr: 'Soins Préventifs & Généraux' },
  service_category_cosmetic: { en: 'Cosmetic & Therapeutic Treatments', fr: 'Traitements Esthétiques & Thérapeutiques' },
  service_category_restorative: { en: 'Prosthetic & Restorative Solutions', fr: 'Solutions Prothétiques & Restauratrices' },
  service_details_btn: { en: 'Learn More & Details', fr: 'En Savoir Plus' },
  service_book_this: { en: 'Book This Treatment', fr: 'Réserver ce Soin' },
  service_close_modal: { en: 'Close Details', fr: 'Fermer' },

  // ==========================================
  // GALLERY PAGE
  // ==========================================
  gallery_hero_badge: { en: 'Smile Transformations', fr: 'Métamorphoses du Sourire' },
  gallery_hero_title_1: { en: 'Real Patients.', fr: 'Vrais Patients.' },
  gallery_hero_title_2: { en: 'Remarkable Results.', fr: 'Résultats Remarquables.' },
  gallery_hero_sub: { en: 'Explore our interactive gallery of genuine smile makeovers. Slide the divider on each card to view the precise Before and After progression.', fr: 'Explorez notre galerie interactive. Glissez le séparateur pour observer l’évolution précise Avant et Après.' },
  gallery_filter_all: { en: 'All Cases', fr: 'Tous les Cas' },
  gallery_filter_whitening: { en: 'Whitening', fr: 'Blanchiment' },
  gallery_filter_veneers: { en: 'Veneers & Aesthetics', fr: 'Facettes & Esthétique' },
  gallery_filter_restoration: { en: 'Restorations & Implants', fr: 'Restaurations & Implants' },
  gallery_filter_ortho: { en: 'Orthodontics & Alignment', fr: 'Orthodontie & Alignement' },
  gallery_slide_instruction: { en: 'Drag the slider across the image to compare results', fr: 'Glissez le séparateur pour comparer les résultats' },

  // ==========================================
  // TESTIMONIALS PAGE
  // ==========================================
  testimonials_hero_badge: { en: 'Real Experiences', fr: 'Expériences Vécues' },
  testimonials_hero_title_1: { en: 'Loved by Patients,', fr: 'Plébiscité par Nos Patients,' },
  testimonials_hero_title_2: { en: 'Trusted by Families', fr: 'Recommandé par les Familles' },
  testimonials_hero_sub: { en: 'Read how Dr. Ntongsi and the clinical team transformed patient smiles with gentle touch and genuine empathy.', fr: 'Découvrez comment le Dr. Ntongsi et toute l’équipe transforment les sourires avec douceur et bienveillance.' },
  submit_review_title: { en: 'Share Your Treatment Experience', fr: 'Partagez Votre Expérience' },
  submit_review_sub: { en: 'Your feedback inspires our team and helps other patients choose confident, pain-free dental care.', fr: 'Vos avis inspirent notre équipe et aident d’autres patients à choisir des soins en toute confiance.' },
  field_rating: { en: 'Rating (1 to 5 Stars)', fr: 'Votre Note (1 à 5 Étoiles)' },
  field_review_text: { en: 'Your Feedback / Comment', fr: 'Votre Avis / Témoignage' },
  field_review_author: { en: 'Your Name or Initials', fr: 'Votre Nom ou Initiales' },
  field_review_service: { en: 'Treatment Received', fr: 'Traitement Reçu' },
  submit_review_btn: { en: 'Publish Patient Review', fr: 'Publier Mon Témoignage' },
  review_published_success: { en: 'Thank you! Your review has been submitted.', fr: 'Merci ! Votre avis a été enregistré avec succès.' },

  // ==========================================
  // BLOG PAGE
  // ==========================================
  blog_hero_badge: { en: 'Treats for Teeth', fr: 'Conseils Bucco-Dentaires' },
  blog_hero_title_1: { en: 'Expert Advice for', fr: 'Conseils d’Experts pour' },
  blog_hero_title_2: { en: 'Every Smile', fr: 'Chaque Sourire' },
  blog_hero_sub: { en: 'Stay informed with scientifically grounded, easy-to-understand dental tips written by experienced dentists.', fr: 'Restez informé grâce à des conseils dentaires fiables et faciles à comprendre rédigés par nos spécialistes.' },
  blog_search_placeholder: { en: 'Search dental articles by title, topic, or keyword...', fr: 'Rechercher un article par titre ou mot-clé...' },
  blog_filter_all: { en: 'All Articles', fr: 'Tous les Articles' },
  blog_filter_hygiene: { en: 'Oral Hygiene', fr: 'Hygiène Bucco-Dentaire' },
  blog_filter_restorative: { en: 'Restorative & Wellness', fr: 'Soins & Bien-être' },
  blog_filter_cosmetics: { en: 'Cosmetic Dentistry', fr: 'Dentisterie Esthétique' },
  blog_back_btn: { en: 'Back to Articles', fr: 'Retour aux Articles' },
  blog_share_article: { en: 'Share Article', fr: 'Partager l’Article' },
  blog_copied: { en: 'Link copied to clipboard!', fr: 'Lien copié dans le presse-papiers !' },

  // ==========================================
  // CONTACT PAGE
  // ==========================================
  contact_hero_badge: { en: 'Get In Touch', fr: 'Contactez-Nous' },
  contact_hero_title_1: { en: 'We Are Here For', fr: 'Nous Sommes à Votre Écoute pour' },
  contact_hero_title_2: { en: 'Your Healthy Smile', fr: 'Votre Plus Beau Sourire' },
  contact_hero_sub: { en: 'Reach out to schedule an appointment, ask a dental question, or request priority emergency dental care in Bamenda.', fr: 'Contactez-nous pour réserver un rendez-vous, poser une question ou demander une prise en charge urgente à Bamenda.' },
  contact_info_title: { en: 'Clinic Information', fr: 'Coordonnées de la Clinique' },
  contact_address_label: { en: 'Location Address', fr: 'Adresse' },
  contact_address_val: { en: '1 council market, Adjecent upper entrance motor park, Bamenda, Cameroon', fr: '1 council market, Entrée haute de la gare routière, Bamenda, Cameroun' },
  contact_phones_label: { en: 'Direct Phone Lines', fr: 'Lignes Téléphoniques' },
  contact_email_label: { en: 'Email Inquiries', fr: 'Courriel' },
  contact_hours_label: { en: 'Consultation Hours', fr: 'Horaires d’Ouverture' },
  contact_directions_btn: { en: 'Open in Google Maps', fr: 'Ouvrir dans Google Maps' },
  contact_emergency_card_title: { en: 'Dental Emergency Priority', fr: 'Urgences Dentaires Prioritaires' },
  contact_emergency_card_desc: { en: 'Severe toothache, broken tooth, or dental infection? Call our emergency triage team right away.', fr: 'Rage de dent sévère, dent fracturée ou abcès ? Appelez immédiatement notre service d’urgence.' },
  contact_call_now_btn: { en: 'Call Emergency Line', fr: 'Appeler les Urgences' },

  // ==========================================
  // CHATBOT & FLOATING WIDGETS
  // ==========================================
  chat_welcome_title: { en: 'OXY-DENTAL Care Assistant', fr: 'Assistant OXY-DENTAL' },
  chat_welcome_sub: { en: 'Ask anything about dental services, hours, or emergency care.', fr: 'Posez vos questions sur nos soins, horaires ou urgences.' },
  chat_input_placeholder: { en: 'Type your question...', fr: 'Écrivez votre message...' },
  chat_quick_call: { en: 'Call Clinic', fr: 'Appeler' },
  chat_quick_book: { en: 'Book Visit', fr: 'Rendez-vous' },
  whatsapp_tooltip: { en: 'Chat with us on WhatsApp', fr: 'Discutez avec nous sur WhatsApp' }
};
