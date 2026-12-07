import type { Specialisation } from '@/lib/api';
import type { Lang } from '../langContext';

export type AcademyCopy = {
  nav: {
    training: string;
    home: string;
    freeVideos: string;
    faq: string;
    logIn: string;
    brandAria: string;
  };
  hero: {
    kicker: string;
    pillSuffix: string;
    title: string;
    subtitle: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: { label: string; value: string }[];
    stageTopLeft: string;
    stageTopRight: string;
    stageCopyLine1: string;
    stageCopyLine2: string;
    floatingOneLabel: string;
    floatingOneStrong: string;
    floatingTwoLabel: string;
    floatingTwoStrong: string;
  };
  ui: {
    metricsAria: string;
    manifesto: { num: string; label: string };
    observation: string;
    humanPortraitLine1: string;
    humanPortraitLine2: string;
    humanSection: { num: string; label: string };
    marketSection: { num: string; label: string };
    trainingSection: { num: string; label: string };
    consoleLabel: string;
    consoleFeatures: string[];
    careerSection: { num: string; label: string };
    videosSection: { num: string; label: string };
    freeBadge: string;
    unlockKicker: string;
    unlockProof: string[];
    skillsSection: { num: string; label: string };
    testimonialsSection: { num: string; label: string };
    testimonialTag: string;
    journeySection: { num: string; label: string };
    faqSection: { num: string; label: string };
    finalKicker: string;
    footerCopyright: string;
    footerPrivacy: string;
    footerTerms: string;
    footerLegal: string;
  };
  mission: {
    title: string;
    description: string;
    observation: string;
    training: string;
  };
  philosophy: {
    title: string;
    strikingFact: string;
    insight: string;
    capabilitiesTitle: string;
    capabilities: string[];
    quote: string;
  };
  market: {
    title: string;
    subtitle: string;
    stats: { label: string; value: string }[];
  };
  masterclasses: {
    title: string;
    description: string;
    programTitle: string;
    access: string;
    accessDetail: string;
    availability: string;
  };
  career: {
    title: string;
    subtitle: string;
    benefits: { title: string; description: string }[];
  };
  freeVideos: {
    title: string;
    description: string;
    modules: { title: string; duration: string; description: string }[];
    cta: string;
    unlockCta: string;
    unlockDesc: string;
    seeAll: string;
  };
  skills: {
    title: string;
    description: string;
    items: { title: string; description: string }[];
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: { title: string; description: string }[];
  };
  testimonials: {
    title: string;
    subtitle: string;
  };
  faq: {
    title: string;
    subtitle: string;
    questions: { q: string; a: string }[];
  };
  finalCta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  formationsPage: {
    title: string;
    lead1: string;
    lead2: string;
    cardTitle: string;
    cardBody: string;
    cardCta: string;
    howTitle: string;
    howSteps: { title: string; body: string }[];
    howCtaPrimary: string;
    howLearnMore: string;
    leadMagnetTitle: string;
    leadMagnetBody: string;
    leadMagnetCta: string;
  };
  auth: {
    loginKicker: string;
    loginTitle: string;
    loginLead: string;
    email: string;
    password: string;
    forgotPassword: string;
    submitLogin: string;
  };
  portal: {
    loading: string;
    submitting: string;
    backToSite: string;
    showPassword: string;
    hidePassword: string;
    forgotPasswordTitle: string;
    forgotPasswordLead: string;
    forgotSubmit: string;
    forgotSuccess: string;
    forgotBackSignIn: string;
    resetPasswordTitle: string;
    resetPasswordSubmit: string;
    activateTitle: string;
    activateSubmit: string;
    confirmPassword: string;
    newPassword: string;
    tokenMissing: string;
    tokenInvalid: string;
    tokenUsed: string;
    tokenExpired: string;
    passwordsMismatch: string;
    passwordTooShort: string;
    pleaseFillAll: string;
    dashboardWelcome: string;
    dashboardModules: string;
    dashboardEmpty: string;
    dashboardNoAccess: string;
    dashboardLead: string;
    /** `{{count}}` */
    dashboardVideoCount: string;
    specialisations: Record<Specialisation, string>;
    dashboardLogout: string;
    dashboardLoadError: string;
    moduleWatch: string;
    modulePrev: string;
    moduleBackToModules: string;
    moduleNext: string;
    moduleOpenError: string;
    moduleList: string;
    moduleSidebarTitle: string;
    studentArea: string;
    signInGeneric: string;
    durationLabel: string;
    dashboardModalClose: string;
    dashboardOpenFullPlayer: string;
    dashboardTopVideos: string;
  };
};

const EN: AcademyCopy = {
  nav: {
    training: 'Training',
    home: 'Home',
    freeVideos: 'Free videos',
    faq: 'FAQ',
    logIn: 'Log in',
    brandAria: 'MET Academy home'
  },
  hero: {
    kicker: 'MET Academy',
    pillSuffix: 'international patient journey',
    title: 'Develop your practice, at your own pace',
    subtitle: 'An immersion into the heart of the patient journey',
    description:
      'Become an expert in post-operative care with METCARE® and join a network of over 1,300 certified professionals who are transforming the journey of thousands of patients every day in plastic, reconstructive and reparative surgery.',
    ctaPrimary: 'Discover our online classes',
    ctaSecondary: 'Download the guide',
    stats: [
      { label: 'certified experts', value: '+ 1,300' },
      { label: 'partner surgeons', value: '2,500' },
      { label: 'member countries', value: '27' }
    ],
    stageTopLeft: 'MET Academy',
    stageTopRight: 'Protocol 01',
    stageCopyLine1: 'Discover the METCARE universe',
    stageCopyLine2: '+ 1,300 professionals trained',
    floatingOneLabel: 'Care',
    floatingOneStrong: 'Precision + kindness',
    floatingTwoLabel: 'Access',
    floatingTwoStrong: '3 months / 24-7'
  },
  ui: {
    metricsAria: 'Academy metrics',
    manifesto: { num: '01', label: 'Mission signal' },
    observation: 'Observation',
    humanPortraitLine1: 'Human sensitivity',
    humanPortraitLine2: 'Listening before technique',
    humanSection: { num: '02', label: 'Necessary profession' },
    marketSection: { num: '03', label: 'Global market' },
    trainingSection: { num: '04', label: 'Academy command center' },
    consoleLabel: 'Upcoming release',
    consoleFeatures: ['Video modules', 'Resources', 'Mobile access', 'Certification'],
    careerSection: { num: '05', label: 'Career architecture' },
    videosSection: { num: '06', label: 'Free access studio' },
    freeBadge: 'Free',
    unlockKicker: 'Free module access',
    unlockProof: ['Track progress', 'Free previews', 'Certificate path'],
    skillsSection: { num: '07', label: 'Capability matrix' },
    testimonialsSection: { num: '08', label: 'Experience wall' },
    testimonialTag: 'MET CARE',
    journeySection: { num: '09', label: 'Journey' },
    faqSection: { num: '10', label: 'Questions' },
    finalKicker: 'MET Academy / international authority',
    footerCopyright: '© 2026 MET Academy. Developed with artistic soul and precision.',
    footerPrivacy: 'Privacy Policy',
    footerTerms: 'Terms & Conditions',
    footerLegal: 'Legal Notice'
  },
  mission: {
    title: 'Each year, we support more than 8,000 transformations.',
    description:
      'Our mission is simple: to train the next generation of pre- and post-operative experts, capable of supporting, securing and transforming the patient journey in cosmetic surgery.',
    observation:
      'The observation remains the same: there is a lack of trained, humane professionals capable of securing each step of the surgical process.',
    training:
      'MET Academy trains pre- and post-operative experts through recognized professional programs, accessible online and at your own pace.'
  },
  philosophy: {
    title: 'This profession exists out of necessity, not because of a trend.',
    strikingFact:
      'In cosmetic surgery, one fact is striking: 90% of those operated on are women... but 90% of surgeons are men, who themselves have never had surgery.',
    insight:
      'Between the two, there is a lack of space for listening, understanding, emotion, and human sensitivity.',
    capabilitiesTitle: 'We train professionals capable of:',
    capabilities: [
      'Reassuring patients',
      'Accompanying them',
      'Understanding fears and vulnerabilities',
      'Explaining transformations',
      'Intervening on the body with precision and kindness'
    ],
    quote: 'This profession is not just about aesthetics. It is profoundly human.'
  },
  market: {
    title: 'A rapidly growing international market',
    subtitle: 'All these patients need competent experts trained in pre- and post-operative care.',
    stats: [
      { label: 'Daily procedures in France', value: '+1,300' },
      { label: 'Interventions per year', value: '500K+' },
      { label: 'Market in 2025 (×3 in 10 years)', value: '€17 bn' }
    ]
  },
  masterclasses: {
    title: 'Discover our Masterclasses',
    description:
      'Online courses specifically designed to provide you with in-depth and unique expertise in pre- and post-operative care, accessible wherever you are and at your own pace.',
    programTitle: 'A 100% online, flexible and interactive training program',
    access: '3 months of 24/7 access',
    accessDetail: 'Unlimited access to video modules and resources, on computer and mobile.',
    availability: 'The training courses will be available soon.'
  },
  career: {
    title: 'Unveil your career',
    subtitle:
      'Give meaning back to your practice, rediscover the human element at the heart of your profession and flourish in a path that combines care, expertise and well-being.',
    benefits: [
      {
        title: 'Powerful professional network',
        description: 'Work hand in hand with internationally recognized HD plastic surgeons.'
      },
      {
        title: 'Passion rediscovered',
        description: 'Rediscover your passion for your profession in a caring environment that respects your well-being.'
      },
      {
        title: 'Exceptional support',
        description: 'Provide exceptional human and technical support throughout the pre- and post-operative process.'
      },
      {
        title: 'Certificate of completion',
        description: 'Obtain an official certificate of completion and an initiation certificate.'
      }
    ]
  },
  freeVideos: {
    title: 'Free videos',
    description:
      'Discover our free access modules. A free preview to familiarize yourself with our teaching approach and the METCARE® universe.',
    modules: [
      {
        title: 'Introduction to post-operative care',
        duration: '2:13',
        description: 'Discover the essential basics and best practices for supporting your patients.'
      },
      {
        title: 'Lymphatic drainage techniques',
        duration: '3:03',
        description: 'Learn the fundamental techniques of lymphatic drainage and their post-surgical benefits.'
      },
      {
        title: 'Cosmetic repair: the basics',
        duration: '3:03',
        description: 'Introduction to cosmetic repair techniques and professional camouflage.'
      }
    ],
    cta: 'Watch for free',
    unlockCta: 'Sign in to unlock your free modules',
    unlockDesc:
      'Access all of our training courses, track your progress and obtain your MET completion certificate.',
    seeAll: 'See all training courses'
  },
  skills: {
    title: 'What you will be able to do',
    description: 'Develop your skills with recognized professional techniques in the post-operative field.',
    items: [
      {
        title: 'Post-operative care',
        description: 'Master the care protocols, scar management and personalized support for your patients.'
      },
      {
        title: 'Lymphatic drainage',
        description: 'Advanced manual lymphatic drainage techniques to optimize recovery and reduce edema.'
      },
      {
        title: 'Cosmetic repair',
        description: 'Camouflage techniques and aesthetic repair to restore your patients’ confidence.'
      }
    ]
  },
  howItWorks: {
    title: 'How it works',
    subtitle: 'A simple and structured course to develop your post-operative care skills.',
    steps: [
      {
        title: 'Receive your access',
        description:
          'Your administrator creates your MET Academy account. Activate it from your email, then sign in.'
      },
      {
        title: 'Follow the modules',
        description: 'Learn at your own pace with our video modules and track your progress in real time.'
      },
      {
        title: 'Receive your diploma',
        description: 'Obtain your MET completion certificate as soon as you finish your training to enhance your expertise.'
      }
    ]
  },
  testimonials: {
    title: 'They share their experience with you',
    subtitle: 'Discover the feedback from our trained professionals and their experience with MET Academy.'
  },
  faq: {
    title: 'Frequently Asked Questions',
    subtitle: 'Everything you need to know about our training programs',
    questions: [
      {
        q: 'How do I access the training courses?',
        a: 'Your administrator enables your access. Sign in and open the training area from your dashboard once modules are live.'
      },
      { q: 'Are there any prerequisites?', a: 'Our programs are designed for healthcare and allied professionals involved in peri-operative care.' },
      { q: 'How long does a training course last?', a: 'You get flexible access—typically several months—with progress you control.' },
      { q: 'How does payment work?', a: 'Secure checkout options will be available at launch; details follow when enrollment opens.' },
      { q: 'Is the certificate of attendance recognized?', a: 'You receive an official MET completion certificate; recognition depends on your local regulations.' }
    ]
  },
  finalCta: {
    eyebrow: 'Immediate availability',
    title: 'Become a leading authority in your region!',
    subtitle:
      'Seize the opportunity to stand out with My Esthetic Travel®. In a rapidly growing market where demand exceeds supply, our expertise opens the doors to a promising professional future.',
    ctaPrimary: 'Discover our online classes',
    ctaSecondary: 'Make an appointment'
  },
  formationsPage: {
    title: 'MET Academy trainings',
    lead1: 'A curated selection of professional post-operative and restorative programmes.',
    lead2: 'Online access, at your own pace. Exclusive MET Academy training.',
    cardTitle: 'Four specialisations, one academy.',
    cardBody: 'Body Recovery™, Face Recovery™, Scar Recovery™ and Lymphatic Drainage & Pre-operative Support: a first look at what you will master. Once your access is active, sign in to follow the full training.',
    cardCta: 'Sign in',
    howTitle: 'How does it work?',
    howSteps: [
      {
        title: 'Receive your access',
        body: 'Your organisation provisions your account; use the activation email you receive.'
      },
      {
        title: 'Choose a training',
        body: 'Guided video modules and validation quizzes.'
      },
      {
        title: 'Obtain your MET follow-up certificate',
        body: 'Show your expertise to your patients with confidence.'
      }
    ],
    howCtaPrimary: 'Sign in',
    howLearnMore: 'Learn more',
    leadMagnetTitle: 'Still unsure?',
    leadMagnetBody: 'Discover the MET method in a glance with our free guide.',
    leadMagnetCta: 'Download the free guide'
  },
  auth: {
    loginKicker: 'Secure access',
    loginTitle: 'Log in',
    loginLead: 'Access your MET Academy account.',
    email: 'E-mail',
    password: 'Password',
    forgotPassword: 'Forgot your password?',
    submitLogin: 'Log in'
  },
  portal: {
    loading: 'Loading…',
    submitting: 'Please wait…',
    backToSite: 'Back to MET Academy',
    showPassword: 'Show',
    hidePassword: 'Hide',
    forgotPasswordTitle: 'Forgot password',
    forgotPasswordLead: 'Enter your email. If an account exists, you will receive a reset link.',
    forgotSubmit: 'Send reset link',
    forgotSuccess:
      'If an account exists with this email, you will receive a reset link shortly.',
    forgotBackSignIn: 'Back to sign in',
    resetPasswordTitle: 'New password',
    resetPasswordSubmit: 'Reset my password',
    activateTitle: 'Activate your account',
    activateSubmit: 'Activate my account',
    confirmPassword: 'Confirm password',
    newPassword: 'New password',
    tokenMissing: 'This link is invalid or incomplete.',
    tokenInvalid: 'This link is invalid.',
    tokenUsed: 'This link has already been used. Sign in directly.',
    tokenExpired: 'This link has expired — contact your administrator.',
    passwordsMismatch: 'Passwords do not match.',
    passwordTooShort: 'Password must be at least 8 characters.',
    pleaseFillAll: 'Please fill in all fields.',
    dashboardWelcome: 'Welcome, {{name}}',
    dashboardModules: 'Modules',
    dashboardEmpty: 'Modules will be available soon.',
    dashboardLead: 'Review your METCARE® protocols at your own pace.',
    dashboardVideoCount: '{{count}} videos',
    dashboardNoAccess: 'No training is linked to your account yet. Please contact the METCARE® team.',
    specialisations: {
      'full-body': 'Body Recovery™',
      'full-face': 'Face Recovery™',
      'scar-recovery': 'Scar Recovery™',
      'lymphatic-preop': 'Lymphatic Drainage & Pre-operative Support',
    },
    dashboardLogout: 'Log out',
    dashboardLoadError: 'Unable to load modules. Try signing in again.',
    moduleWatch: 'Watch',
    modulePrev: 'Previous module',
    moduleBackToModules: 'Back to modules',
    moduleNext: 'Next module',
    moduleOpenError: 'This module is not available.',
    moduleList: 'All modules',
    moduleSidebarTitle: 'Modules',
    studentArea: 'Student area',
    signInGeneric: 'Unable to sign in. Please try again.',
    durationLabel: 'Duration',
    dashboardModalClose: 'Close',
    dashboardOpenFullPlayer: 'Open full player',
    dashboardTopVideos: 'Start here — top picks',
  }
};

const FR: AcademyCopy = {
  nav: {
    training: 'Formations',
    home: 'Accueil',
    freeVideos: 'Vidéos gratuites',
    faq: 'FAQ',
    logIn: 'Se connecter',
    brandAria: 'Accueil MET Academy'
  },
  hero: {
    kicker: 'La référence internationale en formation pré & post-opératoire',
    pillSuffix: '',
    title: 'Faites évoluer votre pratique, à votre rythme',
    subtitle: 'Une immersion au cœur du parcours patient',
    description:
      "Devenez expert(e) du soin post-opératoire avec METCARE® et rejoignez un réseau de +1 300 professionnels certifiés qui transforment chaque jour le parcours de milliers de patients en chirurgie plastique, réparatrice et reconstructrice.",
    ctaPrimary: 'Découvrir nos classes en ligne',
    ctaSecondary: 'Télécharger le guide',
    stats: [
      { label: 'experts certifiés', value: '+ 1 300' },
      { label: 'chirurgiens partenaires', value: '2 500' },
      { label: 'pays membres', value: '27' }
    ],
    stageTopLeft: 'MET Academy',
    stageTopRight: 'Protocole 01',
    stageCopyLine1: "Découvrez l'univers METCARE",
    stageCopyLine2: '+ 1 300 experts certifiés',
    floatingOneLabel: 'Soins',
    floatingOneStrong: 'Précision + bienveillance',
    floatingTwoLabel: 'Accès',
    floatingTwoStrong: '3 mois / 24h-24'
  },
  ui: {
    metricsAria: 'Indicateurs MET Academy',
    manifesto: { num: '01', label: 'Notre mission' },
    observation: 'Le constat',
    humanPortraitLine1: 'Sensibilité humaine',
    humanPortraitLine2: "Écouter avant la technique",
    humanSection: { num: '02', label: 'Un métier nécessaire' },
    marketSection: { num: '03', label: 'Marché international' },
    trainingSection: { num: '04', label: 'Espace formations' },
    consoleLabel: 'Bientôt disponible',
    consoleFeatures: ['Modules vidéo', 'Ressources', 'Accès mobile', 'Certification'],
    careerSection: { num: '05', label: 'Votre carrière' },
    videosSection: { num: '06', label: 'Accès gratuits' },
    freeBadge: 'Gratuit',
    unlockKicker: 'Modules gratuits',
    unlockProof: ['Suivi de progression', 'Aperçus gratuits', 'Parcours attestation'],
    skillsSection: { num: '07', label: 'Compétences' },
    testimonialsSection: { num: '08', label: 'Témoignages' },
    testimonialTag: 'MET CARE',
    journeySection: { num: '09', label: 'Parcours' },
    faqSection: { num: '10', label: 'Questions' },
    finalKicker: 'MET Academy / référence internationale',
    footerCopyright: '© 2026 My Esthetic Travel — MET Academy',
    footerPrivacy: 'Politique de confidentialité',
    footerTerms: 'Conditions générales',
    footerLegal: 'Mentions légales'
  },
  mission: {
    title: 'Chaque année, nous accompagnons plus de 8 000 transformations.',
    description:
      "Notre mission est simple : former les prochaines générations d'experts du pré & post-opératoire, capables d'accompagner, sécuriser et transformer le parcours des patients en chirurgie esthétique.",
    observation:
      "Le constat est toujours le même : il manque de professionnel(le)s formé(e)s, humain(e)s et capables de sécuriser chaque étape du parcours opératoire.",
    training:
      "MET Academy forme les expert(e)s du pré et post-opératoire grâce à des programmes professionnalisants reconnus, accessibles en ligne et à votre rythme."
  },
  philosophy: {
    title: 'Ce métier existe par nécessité, pas par tendance.',
    strikingFact:
      "Dans la chirurgie esthétique, un fait frappe : 90 % des personnes opérées sont des femmes… mais 90 % des chirurgiens sont des hommes, eux-mêmes jamais opérés.",
    insight:
      "Entre les deux, il manque un espace d'écoute, de compréhension, d'émotion, de sensibilité humaine.",
    capabilitiesTitle: 'Nous formons des professionnel(le)s capables de :',
    capabilities: [
      'Rassurer',
      'Accompagner',
      'Comprendre les peurs et les vulnérabilités',
      'Expliquer les transformations',
      'Intervenir sur le corps avec précision et bienveillance'
    ],
    quote: "Ce métier n'est pas seulement esthétique. Il est profondément humain."
  },
  market: {
    title: 'Un marché international en pleine croissance',
    subtitle:
      'Tous ces patients ont besoin d’experts compétents formés aux soins pré et post-opératoires',
    stats: [
      { label: 'Actes quotidiens en France', value: '+1 300' },
      { label: 'Interventions par an', value: '500K+' },
      { label: 'Marché en 2025 (×3 en 10 ans)', value: '17 Mds €' }
    ]
  },
  masterclasses: {
    title: 'Découvrez nos Masterclass',
    description:
      "Des formations en ligne spécialement conçues pour vous transmettre une expertise approfondie et unique dans les soins pré et post-opératoires, accessibles où que vous soyez et à votre rythme.",
    programTitle: 'Une formation 100 % en ligne, flexible et interactive',
    access: "3 mois d'accès 24h/24",
    accessDetail: 'Accès illimité aux modules vidéo et ressources, sur ordinateur et mobile.',
    availability: 'Les formations seront bientôt disponibles.'
  },
  career: {
    title: 'Révélez votre carrière',
    subtitle:
      "Redonnez du sens à votre pratique, retrouvez l'humain au cœur de votre métier et épanouissez-vous dans une voie qui allie soin, expertise et bien-être.",
    benefits: [
      {
        title: 'Réseau professionnel puissant',
        description:
          'Travaillez main dans la main avec des chirurgiens plasticiens HD reconnus internationalement.'
      },
      {
        title: 'Passion retrouvée',
        description:
          'Retrouvez la passion pour votre métier dans un environnement bienveillant et respectueux de votre bien-être.'
      },
      {
        title: 'Accompagnement exceptionnel',
        description:
          'Offrez un soutien humain et technique exceptionnel dans le parcours pré et post-opératoire.'
      },
      {
        title: 'Attestation de suivi',
        description: 'Obtenez une attestation de suivi officielle et une certification initiatique.'
      }
    ]
  },
  freeVideos: {
    title: 'Vidéos gratuites',
    description:
      "Découvrez nos modules en accès libre. Un aperçu offert pour vous familiariser avec notre approche pédagogique et l'univers METCARE®.",
    modules: [
      {
        title: 'Introduction aux soins post‑opératoires',
        duration: '2:13',
        description:
          'Découvrez les bases essentielles et les bonnes pratiques pour accompagner vos patientes.'
      },
      {
        title: 'Techniques de drainage lymphatique',
        duration: '3:03',
        description:
          'Apprenez les gestes fondamentaux du drainage lymphatique et leurs bienfaits post‑chirurgicaux.'
      },
      {
        title: 'Réparation esthétique : les bases',
        duration: '3:03',
        description: 'Introduction aux techniques de réparation esthétique et camouflage professionnel.'
      }
    ],
    cta: 'Regarder gratuitement',
    unlockCta: 'Connectez-vous pour débloquer vos modules gratuits',
    unlockDesc:
      "Accédez à l'intégralité de nos formations, suivez votre progression et obtenez votre attestation de suivi MET.",
    seeAll: 'Voir toutes les formations'
  },
  skills: {
    title: 'Ce que vous saurez faire',
    description:
      'Développez vos compétences avec des techniques professionnelles reconnues dans le domaine post‑opératoire.',
    items: [
      {
        title: 'Soins post‑opératoires',
        description:
          'Maîtrisez les protocoles de soins, la gestion des cicatrices et l’accompagnement personnalisé de vos patientes.'
      },
      {
        title: 'Drainage lymphatique',
        description:
          'Techniques avancées de drainage lymphatique manuel pour optimiser la récupération et réduire les œdèmes.'
      },
      {
        title: 'Réparation esthétique',
        description:
          'Techniques de camouflage et réparation esthétique pour restaurer la confiance de vos patientes.'
      }
    ]
  },
  howItWorks: {
    title: 'Comment ça marche',
    subtitle: 'Un parcours simple et structuré pour développer vos compétences en soins post‑opératoires.',
    steps: [
      {
        title: 'Recevoir votre accès',
        description:
          'Votre administrateur crée votre compte MET Academy. Activez-le depuis votre e-mail, puis connectez-vous.'
      },
      {
        title: 'Suivre les modules',
        description: 'Apprenez à votre rythme avec nos modules vidéo et suivez votre progression en temps réel.'
      },
      {
        title: 'Recevoir votre diplôme',
        description:
          "Obtenez votre attestation de suivi MET dès la fin de votre formation pour valoriser votre expertise."
      }
    ]
  },
  testimonials: {
    title: 'Elles vous partagent leur expérience',
    subtitle: 'Découvrez les retours de nos professionnelles formées et leur expérience avec MET Academy.'
  },
  faq: {
    title: 'Questions fréquentes',
    subtitle: 'Tout ce que vous devez savoir sur nos formations',
    questions: [
      {
        q: 'Comment accéder aux formations ?',
        a: 'Votre administrateur active votre accès. Connectez-vous et ouvrez l’espace formations dès l’ouverture des modules.'
      },
      {
        q: 'Y a‑t‑il des prérequis ?',
        a: 'Les parcours s’adressent aux professionnels de santé et aux métiers du soin en lien avec le pré et post-opératoire.'
      },
      {
        q: 'Combien de temps dure une formation ?',
        a: 'Un accès flexible sur plusieurs mois, avec une progression que vous pilotez à votre rythme.'
      },
      {
        q: 'Comment se passe le paiement ?',
        a: 'Des moyens de paiement sécurisés seront proposés à l’ouverture des inscriptions.'
      },
      {
        q: 'L’attestation de suivi est‑elle reconnue ?',
        a: 'Vous recevez une attestation de suivi MET ; la reconnaissance dépend du cadre réglementaire de votre pays.'
      }
    ]
  },
  finalCta: {
    eyebrow: 'Disponibilité immédiate',
    title: 'Devenez une référence incontournable dans votre région !',
    subtitle:
      "Saisissez l'opportunité de vous démarquer avec My Esthetic Travel®. Dans un marché en pleine croissance où la demande dépasse l'offre, notre expertise vous ouvre les portes d'un avenir professionnel prometteur.",
    ctaPrimary: 'Découvrir nos classes en ligne',
    ctaSecondary: 'Prendre rendez-vous'
  },
  formationsPage: {
    title: 'Formations MET Academy',
    lead1: 'Sélection de formations professionnelles post-opératoires et réparatrices.',
    lead2: 'Accès en ligne, à votre rythme. Formation exclusive MET Academy.',
    cardTitle: 'Quatre spécialisations, une seule académie.',
    cardBody: 'Body Recovery™, Face Recovery™, Scar Recovery™ et Drainage Lymphatique & Accompagnement pré-opératoire : un aperçu de ce que vous allez maîtriser. Une fois votre accès activé, connectez-vous pour suivre la formation complète.',
    cardCta: 'Se connecter',
    howTitle: 'Comment ça marche ?',
    howSteps: [
      {
        title: 'Recevoir votre accès',
        body: 'Votre organisation crée votre compte ; utilisez l’e-mail d’activation que vous recevez.'
      },
      {
        title: 'Choisissez une formation',
        body: 'Modules vidéo guidés, quiz de validation.'
      },
      {
        title: 'Obtenez votre attestation de suivi MET',
        body: 'Valorisez vos compétences auprès des patientes.'
      }
    ],
    howCtaPrimary: 'Se connecter',
    howLearnMore: 'En savoir plus',
    leadMagnetTitle: 'Vous hésitez encore ?',
    leadMagnetBody: "Découvrez la méthode MET en un clin d'œil grâce à notre guide gratuit.",
    leadMagnetCta: 'Télécharger le guide gratuit'
  },
  auth: {
    loginKicker: 'Accès sécurisé',
    loginTitle: 'Se connecter',
    loginLead: 'Accédez à votre compte MET Academy.',
    email: 'E-mail',
    password: 'Mot de passe',
    forgotPassword: 'Mot de passe oublié ?',
    submitLogin: 'Se connecter'
  },
  portal: {
    loading: 'Chargement…',
    submitting: 'Veuillez patienter…',
    backToSite: 'Retour à MET Academy',
    showPassword: 'Afficher',
    hidePassword: 'Masquer',
    forgotPasswordTitle: 'Mot de passe oublié',
    forgotPasswordLead:
      'Indiquez votre e-mail. Si un compte existe, vous recevrez un lien de réinitialisation.',
    forgotSubmit: 'Envoyer le lien',
    forgotSuccess:
      'Si un compte existe avec cet e-mail, vous recevrez un lien de réinitialisation sous peu.',
    forgotBackSignIn: 'Retour à la connexion',
    resetPasswordTitle: 'Nouveau mot de passe',
    resetPasswordSubmit: 'Réinitialiser mon mot de passe',
    activateTitle: 'Activez votre compte',
    activateSubmit: 'Activer mon compte',
    confirmPassword: 'Confirmer le mot de passe',
    newPassword: 'Nouveau mot de passe',
    tokenMissing: 'Ce lien est invalide ou incomplet.',
    tokenInvalid: 'Ce lien est invalide.',
    tokenUsed: 'Ce lien a déjà été utilisé. Connectez-vous directement.',
    tokenExpired: 'Ce lien a expiré — contactez votre administrateur.',
    passwordsMismatch: 'Les mots de passe ne correspondent pas.',
    passwordTooShort: 'Votre mot de passe doit contenir au moins 8 caractères.',
    pleaseFillAll: 'Veuillez remplir tous les champs.',
    dashboardWelcome: 'Bienvenue, {{name}}',
    dashboardModules: 'Modules',
    dashboardEmpty: 'Les modules seront disponibles prochainement.',
    dashboardLead: 'Révisez vos protocoles METCARE® à votre rythme.',
    dashboardVideoCount: '{{count}} vidéos',
    dashboardNoAccess: 'Aucune formation n’est encore associée à votre compte. Contactez l’équipe METCARE®.',
    specialisations: {
      'full-body': 'Body Recovery™',
      'full-face': 'Face Recovery™',
      'scar-recovery': 'Scar Recovery™ – Massage cicatriciel',
      'lymphatic-preop': 'Drainage Lymphatique & Accompagnement pré-opératoire',
    },
    dashboardLogout: 'Déconnexion',
    dashboardLoadError: 'Impossible de charger les modules. Reconnectez-vous.',
    moduleWatch: 'Regarder',
    modulePrev: 'Module précédent',
    moduleBackToModules: 'Retour aux modules',
    moduleNext: 'Module suivant',
    moduleOpenError: 'Ce module n’est pas disponible.',
    moduleList: 'Tous les modules',
    moduleSidebarTitle: 'Modules',
    studentArea: 'Espace étudiant',
    signInGeneric: 'Connexion impossible. Réessayez.',
    durationLabel: 'Durée',
    dashboardModalClose: 'Fermer',
    dashboardOpenFullPlayer: 'Ouvrir le lecteur complet',
    dashboardTopVideos: 'À voir en premier',
  }
};

/** Spanish, informal "tú" like the other METCARE® tunnels. METCARE® product and gesture names stay as they are. */
const ES: AcademyCopy = {
  nav: {
    training: 'Formaciones',
    home: 'Inicio',
    freeVideos: 'Vídeos gratuitos',
    faq: 'Preguntas frecuentes',
    logIn: 'Iniciar sesión',
    brandAria: 'Inicio MET Academy'
  },
  hero: {
    kicker: 'La referencia internacional en formación pre y postoperatoria',
    pillSuffix: '',
    title: 'Haz evolucionar tu práctica, a tu ritmo',
    subtitle: 'Una inmersión en el corazón del recorrido del paciente',
    description:
      'Conviértete en experto/a en cuidados postoperatorios con METCARE® y únete a una red de más de 1 300 profesionales certificados que transforman cada día el recorrido de miles de pacientes en cirugía plástica, reparadora y reconstructiva.',
    ctaPrimary: 'Descubre nuestras clases en línea',
    ctaSecondary: 'Descargar la guía',
    stats: [
      { label: 'expertos certificados', value: '+ 1 300' },
      { label: 'cirujanos colaboradores', value: '2 500' },
      { label: 'países miembros', value: '27' }
    ],
    stageTopLeft: 'MET Academy',
    stageTopRight: 'Protocolo 01',
    stageCopyLine1: 'Descubre el universo METCARE',
    stageCopyLine2: '+ 1 300 expertos certificados',
    floatingOneLabel: 'Cuidados',
    floatingOneStrong: 'Precisión + empatía',
    floatingTwoLabel: 'Acceso',
    floatingTwoStrong: '3 meses / 24 h'
  },
  ui: {
    metricsAria: 'Indicadores MET Academy',
    manifesto: { num: '01', label: 'Nuestra misión' },
    observation: 'La realidad',
    humanPortraitLine1: 'Sensibilidad humana',
    humanPortraitLine2: 'Escuchar antes que la técnica',
    humanSection: { num: '02', label: 'Una profesión necesaria' },
    marketSection: { num: '03', label: 'Mercado internacional' },
    trainingSection: { num: '04', label: 'Espacio de formaciones' },
    consoleLabel: 'Próximamente',
    consoleFeatures: ['Módulos en vídeo', 'Recursos', 'Acceso móvil', 'Certificación'],
    careerSection: { num: '05', label: 'Tu carrera' },
    videosSection: { num: '06', label: 'Acceso gratuito' },
    freeBadge: 'Gratis',
    unlockKicker: 'Módulos gratuitos',
    unlockProof: ['Seguimiento del progreso', 'Vistas previas gratuitas', 'Itinerario con certificado de seguimiento'],
    skillsSection: { num: '07', label: 'Competencias' },
    testimonialsSection: { num: '08', label: 'Testimonios' },
    testimonialTag: 'MET CARE',
    journeySection: { num: '09', label: 'Itinerario' },
    faqSection: { num: '10', label: 'Preguntas' },
    finalKicker: 'MET Academy / referencia internacional',
    footerCopyright: '© 2026 My Esthetic Travel — MET Academy',
    footerPrivacy: 'Política de privacidad',
    footerTerms: 'Condiciones generales',
    footerLegal: 'Aviso legal'
  },
  mission: {
    title: 'Cada año acompañamos más de 8 000 transformaciones.',
    description:
      'Nuestra misión es sencilla: formar a las próximas generaciones de expertos en pre y postoperatorio, capaces de acompañar, proteger y transformar el recorrido de los pacientes en cirugía estética.',
    observation:
      'La realidad es siempre la misma: faltan profesionales formados, humanos y capaces de proteger cada etapa del recorrido quirúrgico.',
    training:
      'MET Academy forma a expertos en pre y postoperatorio mediante programas profesionales reconocidos, accesibles en línea y a tu ritmo.'
  },
  philosophy: {
    title: 'Esta profesión existe por necesidad, no por moda.',
    strikingFact:
      'En la cirugía estética hay un dato que llama la atención: el 90 % de las personas operadas son mujeres… pero el 90 % de los cirujanos son hombres que nunca han sido operados.',
    insight:
      'Entre ambos falta un espacio de escucha, de comprensión, de emoción y de sensibilidad humana.',
    capabilitiesTitle: 'Formamos profesionales capaces de:',
    capabilities: [
      'Tranquilizar',
      'Acompañar',
      'Comprender los miedos y las vulnerabilidades',
      'Explicar las transformaciones',
      'Intervenir sobre el cuerpo con precisión y empatía'
    ],
    quote: 'Esta profesión no es solo estética. Es profundamente humana.'
  },
  market: {
    title: 'Un mercado internacional en pleno crecimiento',
    subtitle:
      'Todos estos pacientes necesitan expertos competentes, formados en cuidados pre y postoperatorios',
    stats: [
      { label: 'Intervenciones diarias en Francia', value: '+1 300' },
      { label: 'Intervenciones al año', value: '500K+' },
      { label: 'Mercado en 2025 (×3 en 10 años)', value: '17 000 M€' }
    ]
  },
  masterclasses: {
    title: 'Descubre nuestras Masterclass',
    description:
      'Formaciones en línea diseñadas para transmitirte una experiencia profunda y única en cuidados pre y postoperatorios, accesibles desde cualquier lugar y a tu ritmo.',
    programTitle: 'Una formación 100 % en línea, flexible e interactiva',
    access: '3 meses de acceso las 24 horas',
    accessDetail: 'Acceso ilimitado a los módulos en vídeo y a los recursos, en ordenador y en móvil.',
    availability: 'Las formaciones estarán disponibles próximamente.'
  },
  career: {
    title: 'Impulsa tu carrera',
    subtitle:
      'Devuelve el sentido a tu práctica, recupera lo humano en el centro de tu profesión y desarróllate en un camino que une cuidado, experiencia y bienestar.',
    benefits: [
      {
        title: 'Una red profesional sólida',
        description:
          'Trabaja de la mano de cirujanos plásticos de alto nivel reconocidos internacionalmente.'
      },
      {
        title: 'Pasión recuperada',
        description:
          'Recupera la pasión por tu profesión en un entorno cercano y respetuoso con tu bienestar.'
      },
      {
        title: 'Un acompañamiento excepcional',
        description:
          'Ofrece un apoyo humano y técnico excepcional durante el recorrido pre y postoperatorio.'
      },
      {
        title: 'Certificado de seguimiento',
        description: 'Obtén un certificado de seguimiento oficial y una certificación de iniciación.'
      }
    ]
  },
  freeVideos: {
    title: 'Vídeos gratuitos',
    description:
      'Descubre nuestros módulos de acceso libre. Un adelanto gratuito para familiarizarte con nuestro enfoque pedagógico y con el universo METCARE®.',
    modules: [
      {
        title: 'Introducción a los cuidados postoperatorios',
        duration: '2:13',
        description:
          'Descubre las bases esenciales y las buenas prácticas para acompañar a tus pacientes.'
      },
      {
        title: 'Técnicas de drenaje linfático',
        duration: '3:03',
        description:
          'Aprende los gestos fundamentales del drenaje linfático y sus beneficios tras la cirugía.'
      },
      {
        title: 'Reparación estética: las bases',
        duration: '3:03',
        description: 'Introducción a las técnicas de reparación estética y de camuflaje profesional.'
      }
    ],
    cta: 'Ver gratis',
    unlockCta: 'Inicia sesión para desbloquear tus módulos gratuitos',
    unlockDesc:
      'Accede a todas nuestras formaciones, sigue tu progreso y obtén tu certificado de seguimiento MET.',
    seeAll: 'Ver todas las formaciones'
  },
  skills: {
    title: 'Lo que sabrás hacer',
    description:
      'Desarrolla tus competencias con técnicas profesionales reconocidas en el ámbito postoperatorio.',
    items: [
      {
        title: 'Cuidados postoperatorios',
        description:
          'Domina los protocolos de cuidado, el manejo de las cicatrices y el acompañamiento personalizado de tus pacientes.'
      },
      {
        title: 'Drenaje linfático',
        description:
          'Técnicas avanzadas de drenaje linfático manual para optimizar la recuperación y reducir los edemas.'
      },
      {
        title: 'Reparación estética',
        description:
          'Técnicas de camuflaje y reparación estética para devolver la confianza a tus pacientes.'
      }
    ]
  },
  howItWorks: {
    title: 'Cómo funciona',
    subtitle: 'Un recorrido sencillo y estructurado para desarrollar tus competencias en cuidados postoperatorios.',
    steps: [
      {
        title: 'Recibe tu acceso',
        description:
          'Tu administrador crea tu cuenta MET Academy. Actívala desde tu correo electrónico y después inicia sesión.'
      },
      {
        title: 'Sigue los módulos',
        description: 'Aprende a tu ritmo con nuestros módulos en vídeo y sigue tu progreso en tiempo real.'
      },
      {
        title: 'Recibe tu diploma',
        description:
          'Obtén tu certificado de seguimiento MET al terminar tu formación para poner en valor tu experiencia.'
      }
    ]
  },
  testimonials: {
    title: 'Ellas comparten su experiencia',
    subtitle: 'Descubre las opiniones de nuestras profesionales formadas y su experiencia con MET Academy.'
  },
  faq: {
    title: 'Preguntas frecuentes',
    subtitle: 'Todo lo que necesitas saber sobre nuestras formaciones',
    questions: [
      {
        q: '¿Cómo accedo a las formaciones?',
        a: 'Tu administrador activa tu acceso. Inicia sesión y entra en el espacio de formaciones en cuanto se abran los módulos.'
      },
      {
        q: '¿Hay requisitos previos?',
        a: 'Los itinerarios están dirigidos a profesionales de la salud y del cuidado vinculados al pre y postoperatorio.'
      },
      {
        q: '¿Cuánto dura una formación?',
        a: 'Un acceso flexible durante varios meses, con un progreso que tú misma/o diriges a tu ritmo.'
      },
      {
        q: '¿Cómo se realiza el pago?',
        a: 'Se ofrecerán medios de pago seguros cuando se abran las inscripciones.'
      },
      {
        q: '¿Está reconocido el certificado de seguimiento?',
        a: 'Recibes un certificado de seguimiento MET; su reconocimiento depende del marco normativo de tu país.'
      }
    ]
  },
  finalCta: {
    eyebrow: 'Disponible de inmediato',
    title: '¡Conviértete en una referencia imprescindible en tu región!',
    subtitle:
      'Aprovecha la oportunidad de destacar con My Esthetic Travel®. En un mercado en pleno crecimiento en el que la demanda supera a la oferta, nuestra experiencia te abre las puertas a un futuro profesional prometedor.',
    ctaPrimary: 'Descubre nuestras clases en línea',
    ctaSecondary: 'Pedir cita'
  },
  formationsPage: {
    title: 'Formaciones MET Academy',
    lead1: 'Selección de formaciones profesionales postoperatorias y reparadoras.',
    lead2: 'Acceso en línea, a tu ritmo. Formación exclusiva MET Academy.',
    cardTitle: 'Cuatro especialidades, una sola academia.',
    cardBody: 'Body Recovery™, Face Recovery™, Scar Recovery™ y Drenaje Linfático & Acompañamiento Preoperatorio: un primer vistazo a lo que vas a dominar. Cuando tu acceso esté activo, inicia sesión para seguir la formación completa.',
    cardCta: 'Iniciar sesión',
    howTitle: '¿Cómo funciona?',
    howSteps: [
      {
        title: 'Recibe tu acceso',
        body: 'Tu organización crea tu cuenta; utiliza el correo de activación que recibas.'
      },
      {
        title: 'Elige una formación',
        body: 'Módulos en vídeo guiados y cuestionarios de validación.'
      },
      {
        title: 'Obtén tu certificado de seguimiento MET',
        body: 'Pon en valor tus competencias ante tus pacientes.'
      }
    ],
    howCtaPrimary: 'Iniciar sesión',
    howLearnMore: 'Saber más',
    leadMagnetTitle: '¿Todavía dudas?',
    leadMagnetBody: 'Descubre el método MET en un abrir y cerrar de ojos con nuestra guía gratuita.',
    leadMagnetCta: 'Descargar la guía gratuita'
  },
  auth: {
    loginKicker: 'Acceso seguro',
    loginTitle: 'Iniciar sesión',
    loginLead: 'Accede a tu cuenta MET Academy.',
    email: 'Correo electrónico',
    password: 'Contraseña',
    forgotPassword: '¿Has olvidado tu contraseña?',
    submitLogin: 'Iniciar sesión'
  },
  portal: {
    loading: 'Cargando…',
    submitting: 'Espera un momento…',
    backToSite: 'Volver a MET Academy',
    showPassword: 'Mostrar',
    hidePassword: 'Ocultar',
    forgotPasswordTitle: 'Contraseña olvidada',
    forgotPasswordLead:
      'Indica tu correo electrónico. Si existe una cuenta, recibirás un enlace para restablecer tu contraseña.',
    forgotSubmit: 'Enviar el enlace',
    forgotSuccess:
      'Si existe una cuenta con este correo, recibirás en breve un enlace para restablecer tu contraseña.',
    forgotBackSignIn: 'Volver al inicio de sesión',
    resetPasswordTitle: 'Nueva contraseña',
    resetPasswordSubmit: 'Restablecer mi contraseña',
    activateTitle: 'Activa tu cuenta',
    activateSubmit: 'Activar mi cuenta',
    confirmPassword: 'Confirmar la contraseña',
    newPassword: 'Nueva contraseña',
    tokenMissing: 'Este enlace no es válido o está incompleto.',
    tokenInvalid: 'Este enlace no es válido.',
    tokenUsed: 'Este enlace ya se ha utilizado. Inicia sesión directamente.',
    tokenExpired: 'Este enlace ha caducado: ponte en contacto con tu administrador.',
    passwordsMismatch: 'Las contraseñas no coinciden.',
    passwordTooShort: 'Tu contraseña debe tener al menos 8 caracteres.',
    pleaseFillAll: 'Rellena todos los campos.',
    dashboardWelcome: 'Hola, {{name}}',
    dashboardModules: 'Módulos',
    dashboardEmpty: 'Los módulos estarán disponibles próximamente.',
    dashboardLead: 'Repasa tus protocolos METCARE® a tu ritmo.',
    dashboardVideoCount: '{{count}} vídeos',
    dashboardNoAccess: 'Todavía no hay ninguna formación asociada a tu cuenta. Ponte en contacto con el equipo METCARE®.',
    specialisations: {
      'full-body': 'Body Recovery™',
      'full-face': 'Face Recovery™',
      'scar-recovery': 'Scar Recovery™ – Masaje de cicatrices',
      'lymphatic-preop': 'Drenaje Linfático & Acompañamiento Preoperatorio',
    },
    dashboardLogout: 'Cerrar sesión',
    dashboardLoadError: 'No se han podido cargar los módulos. Vuelve a iniciar sesión.',
    moduleWatch: 'Ver',
    modulePrev: 'Módulo anterior',
    moduleBackToModules: 'Volver a los módulos',
    moduleNext: 'Módulo siguiente',
    moduleOpenError: 'Este módulo no está disponible.',
    moduleList: 'Todos los módulos',
    moduleSidebarTitle: 'Módulos',
    studentArea: 'Espacio del alumno',
    signInGeneric: 'No se ha podido iniciar sesión. Inténtalo de nuevo.',
    durationLabel: 'Duración',
    dashboardModalClose: 'Cerrar',
    dashboardOpenFullPlayer: 'Abrir el reproductor completo',
    dashboardTopVideos: 'Para empezar',
  }
};

const COPY: Record<Lang, AcademyCopy> = { fr: FR, en: EN, es: ES };

export function getAcademyCopy(lang: Lang): AcademyCopy {
  return COPY[lang] ?? FR;
}

/** @deprecated Use getAcademyCopy(lang) for localized copy */
export const ACADEMY_COPY = EN;
