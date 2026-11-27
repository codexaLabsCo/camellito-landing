export const translations = {
  en: {
    nav: {
      links: [
        { label: 'Services', href: '#services' },
        { label: 'How it works', href: '#how' },
        { label: 'Why Camellito', href: '#why' },
        { label: 'For technicians', href: '#providers' },
        { label: 'FAQ', href: '#faq' },
      ],
      cta: 'Get the app',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      langAria: 'Switch language',
    },
    store: {
      downloadFor: 'Download for',
      iphone: 'iPhone',
      android: 'Android',
      noticeTemplate: '{store} link will be added at launch — Quito & Guayaquil',
      appStoreName: 'App Store',
      playStoreName: 'Google Play',
    },
    hero: {
      badge: 'Now live in Quito and Guayaquil',
      titleLine1: 'Verified technicians',
      titleLine2: 'at your door,',
      titleAccent: 'today.',
      subtitle:
        'Plumbing, electrical, appliances, cooling and more. Book in minutes, follow your technician on the map, and pay securely inside the app.',
      trust: [
        { icon: 'shield', label: 'ID and skills verified' },
        { icon: 'card', label: 'Payment released after the job' },
        { icon: 'pin', label: 'Quito & Guayaquil live' },
      ],
      floatEtaTitle: 'Jorge is 8 min away',
      floatEtaSub: 'Live route · La Carolina',
      floatEscrowTitle: 'ID & skills verified',
      floatEscrowSub: 'Paid via PayPhone escrow',
    },
    phones: {
      locationLabel: 'Location',
      locationCity: 'Quito, Ecuador',
      searchPlaceholder: 'Search {category} pros near you...',
      verifiedPrefix: 'Verified',
      tapFilter: 'Tap icon to filter',
      perHour: 'per hour',
      categories: [
        {
          id: 'plumbing',
          icon: 'wrench',
          label: 'Plumbing',
          techs: [
            { initials: 'JM', name: 'Jorge Mora', trade: 'Plumbing · 6 years', rating: '4.9', reviews: 42, price: '$18' },
            { initials: 'DS', name: 'Diego Salazar', trade: 'Pipes & leaks · 8 yrs', rating: '4.8', reviews: 31, price: '$21' },
            { initials: 'RV', name: 'Rosa Vega', trade: 'Water heaters · 5 yrs', rating: '4.8', reviews: 24, price: '$19' },
          ],
        },
        {
          id: 'electrical',
          icon: 'bolt',
          label: 'Electrical',
          techs: [
            { initials: 'AC', name: 'Ana Cevallos', trade: 'Electrical · 4 years', rating: '4.9', reviews: 38, price: '$22' },
            { initials: 'CV', name: 'Carlos Vera', trade: 'Panels & lights · 7 yrs', rating: '5.0', reviews: 29, price: '$24' },
            { initials: 'MP', name: 'Mateo Ponce', trade: 'Outlets & wiring · 5 yrs', rating: '4.8', reviews: 19, price: '$20' },
          ],
        },
        {
          id: 'appliance',
          icon: 'appliance',
          label: 'Appliance',
          techs: [
            { initials: 'LP', name: 'Luis Paredes', trade: 'Appliances · 9 years', rating: '4.9', reviews: 47, price: '$20' },
            { initials: 'GM', name: 'Gabriel Mena', trade: 'Washers & dryers · 6 yrs', rating: '4.8', reviews: 26, price: '$22' },
            { initials: 'ER', name: 'Elena Ruiz', trade: 'Fridges & ovens · 7 yrs', rating: '4.9', reviews: 33, price: '$23' },
          ],
        },
        {
          id: 'cooling',
          icon: 'snow',
          label: 'Cooling',
          techs: [
            { initials: 'SZ', name: 'Sofía Zambrano', trade: 'AC service · 6 years', rating: '4.9', reviews: 35, price: '$25' },
            { initials: 'HC', name: 'Hugo Castillo', trade: 'Split units · 8 years', rating: '4.8', reviews: 22, price: '$24' },
            { initials: 'NR', name: 'Nicolás Ríos', trade: 'Ventilation · 5 years', rating: '4.8', reviews: 18, price: '$22' },
          ],
        },
      ],
      reviewAndPay: 'Review and pay',
      escrowBadge: 'Escrow',
      jobTitle: 'Leak repair',
      jobSub: 'Jorge Mora · 4.9 ★',
      todayTime: 'Today 15:30',
      duration: '2 hours',
      serviceLine: 'Service (2 h)',
      platformFee: 'Platform fee',
      total: 'Total',
      protected: 'Protected',
      payButton: 'Pay $39.60',
      escrowHeld: 'Held safely in escrow',
      resetHint: 'Tap again to reset preview',
      releaseHint: 'Released only after you mark the job done',
    },
    trustStrip: {
      ariaLabel: 'Platform guarantees',
      items: [
        {
          icon: 'card',
          tone: 'brand',
          title: 'PayPhone Escrow',
          subtitle: 'Released after the job is done',
        },
        {
          icon: 'shield',
          tone: 'gold',
          title: 'ID & Selfie Verified',
          subtitle: 'Cédula & trade proof checked',
        },
        {
          icon: 'pin',
          tone: 'brand',
          title: 'Live Map Tracking',
          subtitle: 'Follow your pro in real time',
        },
        {
          icon: 'clock',
          tone: 'gold',
          title: 'Upfront Hourly Rates',
          subtitle: 'Total visible before booking',
        },
      ],
    },
    how: {
      eyebrow: 'How it works',
      title: 'Three steps from problem to fixed',
      done: 'Done',
      steps: [
        {
          n: '01',
          tag: 'Request',
          type: 'request',
          title: 'Tell us what you need',
          body: 'Pick a service, describe the problem and add a photo. It takes under a minute.',
        },
        {
          n: '02',
          tag: 'Choose',
          type: 'choose',
          title: 'Choose a verified technician',
          body: 'Compare ratings, experience and hourly rate. Every technician passes ID and skill checks.',
        },
        {
          n: '03',
          tag: 'Protected pay',
          type: 'pay',
          title: 'Pay securely in the app',
          body: 'Pay with PayPhone. Your money is released to the technician once the job is marked done.',
        },
      ],
      previews: {
        describeIssue: 'Describe issue',
        timeEstimate: '~45 sec',
        sampleProblem: 'Kitchen sink pipe leak',
        photosAdded: '2 photos added',
        today: 'Today',
        prosNearby: '3 pros available nearby',
        verified: 'Verified',
        proExp: '6 yrs exp',
        payphoneEscrow: 'PayPhone escrow',
        protected: 'Protected',
        heldUntilDone: 'Held until done',
      },
    },
    services: {
      eyebrow: 'Services',
      title: 'Everything your home needs',
      subtitle: 'Over 40 service types inside the app, with transparent hourly rates before you book.',
      bookCta: 'Book in app',
      items: [
        { icon: 'wrench', label: 'Plumbing', note: 'Leaks, drains, taps', rate: 'From $15/hr' },
        { icon: 'bolt', label: 'Electrical', note: 'Wiring, outlets, lights', rate: 'From $18/hr' },
        { icon: 'appliance', label: 'Appliances', note: 'Fridges, washers, ovens', rate: 'From $18/hr' },
        { icon: 'snow', label: 'Air conditioning', note: 'Install, service, repair', rate: 'From $22/hr' },
        { icon: 'hammer', label: 'Carpentry', note: 'Doors, furniture, shelves', rate: 'From $16/hr' },
        { icon: 'brush', label: 'Painting', note: 'Rooms, walls, touch ups', rate: 'From $15/hr' },
        { icon: 'sparkle', label: 'Deep cleaning', note: 'Homes and offices', rate: 'From $14/hr' },
        { icon: 'key', label: 'Locksmith', note: 'Locks, keys, security', rate: 'From $20/hr' },
      ],
      extraTrades: [
        'Water heaters',
        'Glass & aluminum',
        'CCTV & smart locks',
        'Drywall & ceilings',
        'Pest control',
        '+30 more in app',
      ],
    },
    why: {
      eyebrow: 'Why Camellito',
      title: 'Built so you never have to trust a stranger blindly',
      subtitle:
        'Finding a reliable technician in Ecuador usually means asking around and hoping for the best. Camellito replaces that with verification, clear prices and protected payments.',
      features: [
        {
          id: 'verify',
          icon: 'shield',
          tag: 'Identity & skills',
          title: 'Every technician is checked',
          body: 'National ID, selfie match and proof of trade experience are reviewed before anyone can accept a job.',
        },
        {
          id: 'escrow',
          icon: 'card',
          tag: 'PayPhone escrow',
          title: 'Your payment stays protected',
          body: 'Pay with PayPhone when you book. The technician is paid only after you confirm the work is done.',
        },
        {
          id: 'map',
          icon: 'pin',
          tag: 'Live arrival',
          title: 'See the technician arrive',
          body: 'Follow the route on the live map and get a notification when the technician is close to your address.',
        },
        {
          id: 'chat',
          icon: 'chat',
          tag: 'Private chat',
          title: 'Talk before they arrive',
          body: 'Chat or call inside the app to share details, photos and gate instructions without giving out your number.',
        },
      ],
      showcase: {
        verifyTitle: '3-Step Technician Vetting',
        verifyBadge: 'Approved profile',
        verifyItems: [
          'Ecuadorian National ID (Cédula) matched',
          'Live biometric selfie verification',
          'Trade credentials & past job references',
        ],
        escrowTitle: 'PayPhone Protection Flow',
        escrowBadge: 'Zero surprise fees',
        escrowStages: [
          { step: '1. Booked', sub: '$39.60 held', active: true },
          { step: '2. Fixed', sub: 'You inspect', active: true },
          { step: '3. Released', sub: 'Pro gets paid', active: false },
        ],
        escrowNotePrefix: 'Funds stay in escrow until you tap',
        escrowNoteBold: 'Mark job done',
        mapTitle: 'Live GPS Route · Quito',
        mapBadge: '8 min away',
        mapTech: 'Jorge Mora',
        mapHome: 'Your home',
        chatTitle: 'Encrypted In-App Messaging',
        chatBadge: 'Number hidden',
        chatMsg1: 'Hi! I’m 5 minutes out with the replacement valve.',
        chatMsg2: 'Perfect, ring Apt 4B at the main gate.',
      },
    },
    providers: {
      eyebrow: 'For technicians',
      title: 'Get more jobs and get paid safely',
      subtitle:
        'Join the technicians already working through Camellito. No monthly fee, you only share a commission on the jobs you complete.',
      incomingBadge: 'Incoming job request',
      incomingZone: 'La Carolina · 1.2 km',
      incomingJob: 'Electrical panel check',
      incomingMeta: 'Est. 2 hours · Payment pre-authorized',
      incomingPayout: '$44.00',
      incomingPayoutLabel: 'Your payout',
      points: [
        'Jobs sent to you based on your trade and your zone',
        'Weekly payouts, with every job priced before you accept',
        'Build a public rating that wins you repeat customers',
      ],
    },
    reviews: {
      eyebrow: 'Reviews',
      title: 'Trusted in homes across Ecuador',
      summaryRating: '4.8 average',
      summarySub: 'verified customer feedback',
      verifiedLabel: 'Verified',
      items: [
        {
          quote:
            'The technician arrived in forty minutes and fixed the leak the same evening. I could see him coming on the map, which my wife loved.',
          name: 'Daniela V.',
          city: 'Quito',
          service: 'Plumbing',
          initials: 'DV',
        },
        {
          quote:
            'I used to call three people and wait two days. Now I book at night and someone is here in the morning with a fixed price.',
          name: 'Marco T.',
          city: 'Guayaquil',
          service: 'Appliances',
          initials: 'MT',
        },
        {
          quote:
            'As an electrician I get steady work without chasing clients, and the payment is already in the app before I start.',
          name: 'Ana C.',
          city: 'Cuenca',
          service: 'Technician',
          initials: 'AC',
        },
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions people ask us',
      subtitlePrefix: 'Still unsure about something? Write to us at',
      subtitleSuffix: 'or visit our',
      contactLinkLabel: 'contact page',
      items: [
        {
          q: 'How much does a service cost?',
          a: 'Every technician sets an hourly rate and you see it before you book. The app shows the service total, the platform fee and the final amount, so there is nothing added later.',
        },
        {
          q: 'How do you verify technicians?',
          a: 'We check national ID with a selfie match, proof of trade experience and a clean record of completed jobs. Technicians who fall below a rating threshold stop receiving work.',
        },
        {
          q: 'When is the technician paid?',
          a: 'You pay with PayPhone when you book. The money is held until you mark the job as done, so the technician is paid only after the work is finished.',
        },
        {
          q: 'Can I cancel a booking?',
          a: 'Yes. Cancel free of charge before a technician is on the way. Once the technician has started travelling a small cancellation fee may apply.',
        },
        {
          q: 'Which cities do you cover?',
          a: 'Camellito is live in Quito and Guayaquil, with Cuenca and Ambato next. Open the app to see the technicians available in your zone right now.',
        },
      ],
    },
    banner: {
      badge: 'Quito · Guayaquil · Cuenca coming next',
      title: 'Ready to fix what’s broken at home?',
      subtitle:
        'Download Camellito, compare verified local technicians in seconds, and pay safely with PayPhone.',
    },
    footer: {
      tagline:
        'Verified technicians for homes and offices in Ecuador. Booked, tracked and paid in one app.',
      columns: [
        {
          title: 'Explore',
          links: [
            { label: 'How it works', href: '#how' },
            { label: 'Services', href: '#services' },
            { label: 'Why Camellito', href: '#why' },
            { label: 'FAQ', href: '#faq' },
          ],
        },
        {
          title: 'Popular trades',
          links: [
            { label: 'Plumbing', href: '#services' },
            { label: 'Electrical', href: '#services' },
            { label: 'Appliances', href: '#services' },
            { label: 'Air conditioning', href: '#services' },
          ],
        },
        {
          title: 'Company & Legal',
          links: [
            { label: 'Join as a technician', href: '#providers' },
            { label: 'Terms of service', href: '/terms' },
            { label: 'Privacy policy', href: '/privacy' },
            { label: 'Contact support', href: '/contact' },
          ],
        },
      ],
      copyright: 'Camellito. Built for Ecuador.',
      bottomLinks: [
        { label: 'Terms', href: '/terms' },
        { label: 'Privacy', href: '/privacy' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    legal: {
      backHome: 'Back to home',
      lastUpdated: 'Last updated: November 2026',
      terms: {
        eyebrow: 'Legal',
        title: 'Terms of Service',
        intro:
          'These Terms of Service govern your access to and use of the Camellito mobile application and website in Ecuador.',
        sections: [
          {
            heading: '1. Platform role',
            body: 'Camellito connects customers seeking home and office maintenance with independent, verified technicians across Ecuador. Technicians operate as independent professionals and are responsible for the workmanship of completed services.',
          },
          {
            heading: '2. Bookings & transparent pricing',
            body: 'Hourly rates, estimated duration, platform service fees, and applicable taxes are displayed clearly before you confirm a booking. Any extra materials or additional hours must be agreed upon with you in the app prior to execution.',
          },
          {
            heading: '3. PayPhone escrow & payouts',
            body: 'Payments processed through PayPhone are held securely until you mark the job as completed in the app. If a technician fails to arrive or a dispute arises before job completion, contact support so funds remain protected during review.',
          },
          {
            heading: '4. Cancellations & rescheduling',
            body: 'You may cancel free of charge before a technician starts travelling to your address. Once a technician is en route, a small dispatch fee may be retained to cover travel costs.',
          },
          {
            heading: '5. Technician verification & conduct',
            body: 'All technicians complete national ID (Cédula) verification, selfie matching, and trade review before activation. Both customers and technicians must maintain respectful conduct and communicate inside the platform for safety.',
          },
          {
            heading: '6. Governing law & contact',
            body: 'These terms are governed by the laws of the Republic of Ecuador. For questions regarding bookings, refunds, or terms, contact us at hola@camellito.ec.',
          },
        ],
      },
      privacy: {
        eyebrow: 'Privacy & Data Protection',
        title: 'Privacy Policy',
        intro:
          'Camellito respects your personal information in accordance with Ecuador’s Organic Law on Personal Data Protection (LOPDP). Here is how we collect, protect, and use your data.',
        sections: [
          {
            heading: '1. Information we collect',
            body: 'We collect account details (name, email, phone number), service addresses, job descriptions and photos you upload, plus verification documents (Cédula and selfie checks) for technicians onboarding to the platform.',
          },
          {
            heading: '2. Location & live tracking',
            body: 'Address coordinates are used to match nearby technicians and show live arrival ETAs during an active booking. Location sharing stops automatically once the job is marked completed.',
          },
          {
            heading: '3. Payments & private communications',
            body: 'Card and wallet payments are handled securely through PayPhone; Camellito does not store full card numbers on its servers. In-app chat and calling mask personal phone numbers between customers and technicians.',
          },
          {
            heading: '4. Cookies & essential storage',
            body: 'Our website uses minimal local storage solely to remember your selected language preference (English or Spanish). We do not run invasive cross-site ad trackers.',
          },
          {
            heading: '5. Your rights under LOPDP',
            body: 'You can request access, correction, export, or deletion of your personal data at any time by writing to hola@camellito.ec or submitting a request on our Contact page.',
          },
        ],
      },
      contact: {
        eyebrow: 'Support & Inquiries',
        title: 'Contact Camellito',
        intro:
          'Have a question about a booking, technician verification, or joining as a pro? Reach our team in Ecuador directly.',
        infoCards: [
          {
            icon: 'chat',
            title: 'Email support',
            value: 'hola@camellito.ec',
            note: 'Same-day reply Monday–Saturday',
          },
          {
            icon: 'pin',
            title: 'Active coverage',
            value: 'Quito & Guayaquil',
            note: 'Cuenca & Ambato launching next',
          },
          {
            icon: 'clock',
            title: 'Support hours',
            value: '08:00 – 20:00 ECT',
            note: 'Priority help for active bookings',
          },
        ],
        form: {
          title: 'Send us a message',
          topicLabel: 'I am reaching out as',
          topics: [
            { id: 'customer', label: 'Customer' },
            { id: 'technician', label: 'Technician' },
            { id: 'partner', label: 'Business / Partner' },
          ],
          nameLabel: 'Full name',
          namePlaceholder: 'María Fernanda López',
          emailLabel: 'Email address',
          emailPlaceholder: 'you@example.com',
          cityLabel: 'City',
          cities: ['Quito', 'Guayaquil', 'Cuenca', 'Other city'],
          messageLabel: 'How can we help?',
          messagePlaceholder: 'Tell us about your home service question or technician application...',
          submit: 'Send message',
          errorRequired: 'Please enter your name, a valid email, and a message.',
          successTitle: 'Message ready for Camellito support',
          successBody:
            'Thank you, {name}. Your {topic} inquiry for {city} has been logged for preview. You can also email us directly at hola@camellito.ec.',
          sendAnother: 'Send another message',
        },
      },
    },
  },
  es: {
    nav: {
      links: [
        { label: 'Servicios', href: '#services' },
        { label: 'Cómo funciona', href: '#how' },
        { label: 'Por qué Camellito', href: '#why' },
        { label: 'Para técnicos', href: '#providers' },
        { label: 'Preguntas', href: '#faq' },
      ],
      cta: 'Descargar app',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      langAria: 'Cambiar idioma',
    },
    store: {
      downloadFor: 'Descarga para',
      iphone: 'iPhone',
      android: 'Android',
      noticeTemplate: 'El enlace de {store} se habilitará al lanzamiento — Quito y Guayaquil',
      appStoreName: 'App Store',
      playStoreName: 'Google Play',
    },
    hero: {
      badge: 'Ya disponible en Quito y Guayaquil',
      titleLine1: 'Técnicos verificados',
      titleLine2: 'en tu puerta,',
      titleAccent: 'hoy.',
      subtitle:
        'Plomería, electricidad, línea blanca, climatización y más. Reserva en minutos, sigue la ruta en el mapa y paga seguro dentro de la app.',
      trust: [
        { icon: 'shield', label: 'Cédula y oficio verificados' },
        { icon: 'card', label: 'Pago liberado al finalizar' },
        { icon: 'pin', label: 'Quito y Guayaquil activos' },
      ],
      floatEtaTitle: 'Jorge llega en 8 min',
      floatEtaSub: 'Ruta en vivo · La Carolina',
      floatEscrowTitle: 'Cédula y oficio verificados',
      floatEscrowSub: 'Protegido con PayPhone',
    },
    phones: {
      locationLabel: 'Ubicación',
      locationCity: 'Quito, Ecuador',
      searchPlaceholder: 'Busca expertos en {category}...',
      verifiedPrefix: 'Verificados',
      tapFilter: 'Toca para filtrar',
      perHour: 'por hora',
      categories: [
        {
          id: 'plumbing',
          icon: 'wrench',
          label: 'Plomería',
          techs: [
            { initials: 'JM', name: 'Jorge Mora', trade: 'Plomería · 6 años', rating: '4.9', reviews: 42, price: '$18' },
            { initials: 'DS', name: 'Diego Salazar', trade: 'Tuberías y fugas · 8 años', rating: '4.8', reviews: 31, price: '$21' },
            { initials: 'RV', name: 'Rosa Vega', trade: 'Calefones · 5 años', rating: '4.8', reviews: 24, price: '$19' },
          ],
        },
        {
          id: 'electrical',
          icon: 'bolt',
          label: 'Electricidad',
          techs: [
            { initials: 'AC', name: 'Ana Cevallos', trade: 'Electricidad · 4 años', rating: '4.9', reviews: 38, price: '$22' },
            { initials: 'CV', name: 'Carlos Vera', trade: 'Tableros y luces · 7 años', rating: '5.0', reviews: 29, price: '$24' },
            { initials: 'MP', name: 'Mateo Ponce', trade: 'Tomas y cableado · 5 años', rating: '4.8', reviews: 19, price: '$20' },
          ],
        },
        {
          id: 'appliance',
          icon: 'appliance',
          label: 'Línea blanca',
          techs: [
            { initials: 'LP', name: 'Luis Paredes', trade: 'Electrodomésticos · 9 años', rating: '4.9', reviews: 47, price: '$20' },
            { initials: 'GM', name: 'Gabriel Mena', trade: 'Lavadoras y secadoras · 6 años', rating: '4.8', reviews: 26, price: '$22' },
            { initials: 'ER', name: 'Elena Ruiz', trade: 'Neveras y hornos · 7 años', rating: '4.9', reviews: 33, price: '$23' },
          ],
        },
        {
          id: 'cooling',
          icon: 'snow',
          label: 'Climatización',
          techs: [
            { initials: 'SZ', name: 'Sofía Zambrano', trade: 'Aire acond. · 6 años', rating: '4.9', reviews: 35, price: '$25' },
            { initials: 'HC', name: 'Hugo Castillo', trade: 'Equipos split · 8 años', rating: '4.8', reviews: 22, price: '$24' },
            { initials: 'NR', name: 'Nicolás Ríos', trade: 'Ventilación · 5 años', rating: '4.8', reviews: 18, price: '$22' },
          ],
        },
      ],
      reviewAndPay: 'Revisa y paga',
      escrowBadge: 'Protegido',
      jobTitle: 'Reparación de fuga',
      jobSub: 'Jorge Mora · 4.9 ★',
      todayTime: 'Hoy 15:30',
      duration: '2 horas',
      serviceLine: 'Servicio (2 h)',
      platformFee: 'Tarifa de plataforma',
      total: 'Total',
      protected: 'Seguro',
      payButton: 'Pagar $39.60',
      escrowHeld: 'Resguardado hasta finalizar',
      resetHint: 'Toca de nuevo para reiniciar',
      releaseHint: 'Se libera solo cuando marcas el trabajo como listo',
    },
    trustStrip: {
      ariaLabel: 'Garantías de la plataforma',
      items: [
        {
          icon: 'card',
          tone: 'brand',
          title: 'Resguardo PayPhone',
          subtitle: 'Se libera al terminar el trabajo',
        },
        {
          icon: 'shield',
          tone: 'gold',
          title: 'Cédula y Selfie Validada',
          subtitle: 'Identidad y oficio verificados',
        },
        {
          icon: 'pin',
          tone: 'brand',
          title: 'Seguimiento en Mapa',
          subtitle: 'Mira la ruta en tiempo real',
        },
        {
          icon: 'clock',
          tone: 'gold',
          title: 'Tarifas Claras por Hora',
          subtitle: 'Total visible antes de reservar',
        },
      ],
    },
    how: {
      eyebrow: 'Cómo funciona',
      title: 'Tres pasos del problema a la solución',
      done: 'Listo',
      steps: [
        {
          n: '01',
          tag: 'Solicita',
          type: 'request',
          title: 'Cuéntanos qué necesitas',
          body: 'Elige un servicio, describe el problema y agrega una foto. Toma menos de un minuto.',
        },
        {
          n: '02',
          tag: 'Elige',
          type: 'choose',
          title: 'Escoge un técnico verificado',
          body: 'Compara calificaciones, experiencia y tarifa por hora. Todos pasan revisión de cédula y oficio.',
        },
        {
          n: '03',
          tag: 'Pago seguro',
          type: 'pay',
          title: 'Paga tranquilo en la app',
          body: 'Paga con PayPhone. Tu dinero se libera al técnico únicamente cuando confirmas que terminó.',
        },
      ],
      previews: {
        describeIssue: 'Describe el daño',
        timeEstimate: '~45 seg',
        sampleProblem: 'Fuga en tubería de cocina',
        photosAdded: '2 fotos adjuntas',
        today: 'Hoy',
        prosNearby: '3 técnicos disponibles cerca',
        verified: 'Verificado',
        proExp: '6 años exp',
        payphoneEscrow: 'Resguardo PayPhone',
        protected: 'Protegido',
        heldUntilDone: 'Retenido hasta finalizar',
      },
    },
    services: {
      eyebrow: 'Servicios',
      title: 'Todo lo que tu hogar necesita',
      subtitle: 'Más de 40 categorías dentro de la app, con tarifas claras por hora antes de reservar.',
      bookCta: 'Reservar en app',
      items: [
        { icon: 'wrench', label: 'Plomería', note: 'Fugas, desagües, llaves', rate: 'Desde $15/h' },
        { icon: 'bolt', label: 'Electricidad', note: 'Cableado, tomas, luces', rate: 'Desde $18/h' },
        { icon: 'appliance', label: 'Línea blanca', note: 'Neveras, lavadoras, hornos', rate: 'Desde $18/h' },
        { icon: 'snow', label: 'Aire acondicionado', note: 'Instalación y mantenimiento', rate: 'Desde $22/h' },
        { icon: 'hammer', label: 'Carpintería', note: 'Puertas, muebles, repisas', rate: 'Desde $16/h' },
        { icon: 'brush', label: 'Pintura', note: 'Paredes, cuartos, retoques', rate: 'Desde $15/h' },
        { icon: 'sparkle', label: 'Limpieza profunda', note: 'Hogares y oficinas', rate: 'Desde $14/h' },
        { icon: 'key', label: 'Cerrajería', note: 'Chapaduras, llaves, seguridad', rate: 'Desde $20/h' },
      ],
      extraTrades: [
        'Calefones',
        'Vidrio y aluminio',
        'Cámaras y cerraduras',
        'Gypsum y tumbados',
        'Fumigación',
        '+30 más en la app',
      ],
    },
    why: {
      eyebrow: 'Por qué Camellito',
      title: 'Diseñado para no confiar a ciegas en desconocidos',
      subtitle:
        'Buscar un técnico confiable en Ecuador suele depender de recomendaciones y suerte. Camellito lo reemplaza con verificación, precios claros y pagos protegidos.',
      features: [
        {
          id: 'verify',
          icon: 'shield',
          tag: 'Identidad y oficio',
          title: 'Cada técnico es verificado',
          body: 'Revisamos cédula ecuatoriana, coincidencia biométrica con selfie y experiencia comprobada antes de activar un perfil.',
        },
        {
          id: 'escrow',
          icon: 'card',
          tag: 'Resguardo PayPhone',
          title: 'Tu dinero siempre protegido',
          body: 'Pagas con PayPhone al reservar. El técnico recibe el pago solo cuando confirmas que el trabajo quedó bien.',
        },
        {
          id: 'map',
          icon: 'pin',
          tag: 'Llegada en vivo',
          title: 'Mira al técnico en camino',
          body: 'Sigue la ruta en el mapa en tiempo real y recibe aviso cuando esté cerca de tu dirección.',
        },
        {
          id: 'chat',
          icon: 'chat',
          tag: 'Chat privado',
          title: 'Coordina antes de su llegada',
          body: 'Chatea o llama dentro de la app para enviar fotos e indicaciones sin compartir tu número personal.',
        },
      ],
      showcase: {
        verifyTitle: 'Validación en 3 pasos',
        verifyBadge: 'Perfil aprobado',
        verifyItems: [
          'Cédula ecuatoriana validada',
          'Selfie biométrica en vivo verificada',
          'Referencias y experiencia en el oficio',
        ],
        escrowTitle: 'Flujo de resguardo PayPhone',
        escrowBadge: 'Sin cobros ocultos',
        escrowStages: [
          { step: '1. Reservado', sub: '$39.60 retenido', active: true },
          { step: '2. Reparado', sub: 'Tú revisas', active: true },
          { step: '3. Liberado', sub: 'Pago al técnico', active: false },
        ],
        escrowNotePrefix: 'Los fondos permanecen seguros hasta que presiones',
        escrowNoteBold: 'Marcar trabajo listo',
        mapTitle: 'Ruta GPS en vivo · Quito',
        mapBadge: 'A 8 min',
        mapTech: 'Jorge Mora',
        mapHome: 'Tu hogar',
        chatTitle: 'Mensajería privada en la app',
        chatBadge: 'Número oculto',
        chatMsg1: '¡Hola! Estoy a 5 minutos con el repuesto listo.',
        chatMsg2: 'Perfecto, toca el timbre del Depto 4B.',
      },
    },
    providers: {
      eyebrow: 'Para técnicos',
      title: 'Consigue más trabajos y cobra seguro',
      subtitle:
        'Únete a los técnicos que ya trabajan con Camellito. Sin cuota mensual; solo compartes comisión por trabajo completado.',
      incomingBadge: 'Nueva solicitud',
      incomingZone: 'La Carolina · 1.2 km',
      incomingJob: 'Revisión de tablero eléctrico',
      incomingMeta: 'Est. 2 horas · Pago preautorizado',
      incomingPayout: '$44.00',
      incomingPayoutLabel: 'Tu ingreso',
      points: [
        'Recibe solicitudes según tu especialidad y tu zona',
        'Pagos semanales, con tarifa clara antes de aceptar',
        'Construye una reputación pública que atrae más clientes',
      ],
    },
    reviews: {
      eyebrow: 'Opiniones',
      title: 'Confianza en hogares de Ecuador',
      summaryRating: '4.8 promedio',
      summarySub: 'reseñas verificadas en la app',
      verifiedLabel: 'Verificado',
      items: [
        {
          quote:
            'El técnico llegó en cuarenta minutos y arregló la fuga esa misma tarde. Pudimos verlo venir en el mapa, lo cual nos dio mucha tranquilidad.',
          name: 'Daniela V.',
          city: 'Quito',
          service: 'Plomería',
          initials: 'DV',
        },
        {
          quote:
            'Antes llamaba a tres personas y esperaba dos días. Ahora reservo en la noche y en la mañana ya está aquí con precio fijo.',
          name: 'Marco T.',
          city: 'Guayaquil',
          service: 'Línea blanca',
          initials: 'MT',
        },
        {
          quote:
            'Como electricista tengo trabajo constante sin perseguir clientes, y el pago ya está asegurado en la app antes de empezar.',
          name: 'Ana C.',
          city: 'Cuenca',
          service: 'Técnica',
          initials: 'AC',
        },
      ],
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Dudas comunes sobre Camellito',
      subtitlePrefix: '¿Aún tienes preguntas? Escríbenos a',
      subtitleSuffix: 'o visita nuestra',
      contactLinkLabel: 'página de contacto',
      items: [
        {
          q: '¿Cuánto cuesta un servicio?',
          a: 'Cada técnico define su tarifa por hora y la ves antes de reservar. La app muestra el subtotal, la tarifa de plataforma y el total final sin recargos sorpresa.',
        },
        {
          q: '¿Cómo verifican a los técnicos?',
          a: 'Validamos cédula ecuatoriana con selfie biométrica, experiencia en el oficio y el historial de trabajos completados. Quien baje del puntaje mínimo deja de recibir solicitudes.',
        },
        {
          q: '¿Cuándo recibe el pago el técnico?',
          a: 'Pagas con PayPhone al confirmar la reserva. El monto se resguarda hasta que marques el servicio como finalizado.',
        },
        {
          q: '¿Puedo cancelar una reserva?',
          a: 'Sí. Cancelas sin costo antes de que el técnico salga hacia tu domicilio. Si ya inició el traslado, puede aplicar una tarifa mínima.',
        },
        {
          q: '¿En qué ciudades operan?',
          a: 'Camellito ya funciona en Quito y Guayaquil, con Cuenca y Ambato próximamente. Abre la app para ver los técnicos disponibles en tu sector.',
        },
      ],
    },
    banner: {
      badge: 'Quito · Guayaquil · Cuenca próximamente',
      title: '¿Necesitas arreglar algo en casa hoy?',
      subtitle:
        'Descarga Camellito, compara técnicos verificados en segundos y paga seguro con PayPhone.',
    },
    footer: {
      tagline:
        'Técnicos verificados para hogares y oficinas en Ecuador. Reserva, seguimiento y pago en una sola app.',
      columns: [
        {
          title: 'Explorar',
          links: [
            { label: 'Cómo funciona', href: '#how' },
            { label: 'Servicios', href: '#services' },
            { label: 'Por qué Camellito', href: '#why' },
            { label: 'Preguntas', href: '#faq' },
          ],
        },
        {
          title: 'Oficios populares',
          links: [
            { label: 'Plomería', href: '#services' },
            { label: 'Electricidad', href: '#services' },
            { label: 'Línea blanca', href: '#services' },
            { label: 'Aire acondicionado', href: '#services' },
          ],
        },
        {
          title: 'Empresa y Legal',
          links: [
            { label: 'Únete como técnico', href: '#providers' },
            { label: 'Términos de servicio', href: '/terms' },
            { label: 'Política de privacidad', href: '/privacy' },
            { label: 'Contactar soporte', href: '/contact' },
          ],
        },
      ],
      copyright: 'Camellito. Hecho para Ecuador.',
      bottomLinks: [
        { label: 'Términos', href: '/terms' },
        { label: 'Privacidad', href: '/privacy' },
        { label: 'Contacto', href: '/contact' },
      ],
    },
    legal: {
      backHome: 'Volver al inicio',
      lastUpdated: 'Última actualización: noviembre 2026',
      terms: {
        eyebrow: 'Legal',
        title: 'Términos de Servicio',
        intro:
          'Estos Términos de Servicio regulan el acceso y uso de la aplicación móvil y el sitio web de Camellito en Ecuador.',
        sections: [
          {
            heading: '1. Rol de la plataforma',
            body: 'Camellito conecta a personas que requieren mantenimiento para su hogar u oficina con técnicos independientes verificados en Ecuador. Cada técnico actúa como profesional autónomo y responde por la ejecución del servicio.',
          },
          {
            heading: '2. Reservas y precios transparentes',
            body: 'Las tarifas por hora, duración estimada, tarifa de plataforma e impuestos aplicables se muestran antes de confirmar la reserva. Cualquier material u hora adicional debe acordarse contigo en la app antes de realizarse.',
          },
          {
            heading: '3. Resguardo PayPhone y pagos',
            body: 'Los pagos realizados con PayPhone permanecen resguardados hasta que marques el trabajo como finalizado en la app. Si surge algún inconveniente antes de completar el servicio, contáctanos para proteger tu pago.',
          },
          {
            heading: '4. Cancelaciones y reprogramación',
            body: 'Puedes cancelar sin costo antes de que el técnico salga hacia tu domicilio. Una vez iniciado el desplazamiento, puede retenerse una tarifa menor de traslado.',
          },
          {
            heading: '5. Verificación y conducta',
            body: 'Todo técnico completa validación de cédula, selfie biométrica y experiencia comprobada antes de activarse. Tanto clientes como técnicos deben mantener trato respetuoso y coordinar dentro de la app.',
          },
          {
            heading: '6. Legislación aplicable y contacto',
            body: 'Estos términos se rigen por las leyes de la República del Ecuador. Para consultas sobre reservas o reembolsos, escríbenos a hola@camellito.ec.',
          },
        ],
      },
      privacy: {
        eyebrow: 'Privacidad y Protección de Datos',
        title: 'Política de Privacidad',
        intro:
          'Camellito protege tus datos personales conforme a la Ley Orgánica de Protección de Datos Personales (LOPDP) del Ecuador. Aquí detallamos cómo los tratamos.',
        sections: [
          {
            heading: '1. Datos que recopilamos',
            body: 'Recopilamos datos de cuenta (nombre, correo y teléfono), dirección del servicio, descripciones o fotos de fallas que subas y documentos de verificación (cédula y selfie) para técnicos.',
          },
          {
            heading: '2. Ubicación y seguimiento en vivo',
            body: 'Las coordenadas de tu dirección permiten ubicar técnicos cercanos y mostrar el tiempo estimado de llegada durante un servicio activo. El seguimiento finaliza automáticamente al cerrar el trabajo.',
          },
          {
            heading: '3. Pagos y comunicación privada',
            body: 'Los cobros se procesan de forma segura con PayPhone; Camellito no almacena números completos de tarjeta. El chat y las llamadas dentro de la app ocultan tu número personal.',
          },
          {
            heading: '4. Cookies y almacenamiento local',
            body: 'Este sitio web utiliza almacenamiento local mínimo únicamente para recordar tu preferencia de idioma (inglés o español), sin rastreadores publicitarios invasivos.',
          },
          {
            heading: '5. Tus derechos LOPDP',
            body: 'Puedes solicitar acceso, rectificación, portabilidad o eliminación de tus datos personales escribiendo a hola@camellito.ec o mediante nuestra página de Contacto.',
          },
        ],
      },
      contact: {
        eyebrow: 'Soporte y Consultas',
        title: 'Contacta a Camellito',
        intro:
          '¿Tienes dudas sobre una reserva, verificación de técnicos o quieres trabajar con nosotros? Escribe directamente a nuestro equipo en Ecuador.',
        infoCards: [
          {
            icon: 'chat',
            title: 'Correo de soporte',
            value: 'hola@camellito.ec',
            note: 'Respuesta el mismo día, lun–sáb',
          },
          {
            icon: 'pin',
            title: 'Cobertura actual',
            value: 'Quito y Guayaquil',
            note: 'Cuenca y Ambato próximamente',
          },
          {
            icon: 'clock',
            title: 'Horario de atención',
            value: '08:00 – 20:00 ECT',
            note: 'Atención prioritaria en servicios activos',
          },
        ],
        form: {
          title: 'Envíanos un mensaje',
          topicLabel: 'Me comunico como',
          topics: [
            { id: 'customer', label: 'Cliente' },
            { id: 'technician', label: 'Técnico' },
            { id: 'partner', label: 'Empresa / Aliado' },
          ],
          nameLabel: 'Nombre completo',
          namePlaceholder: 'María Fernanda López',
          emailLabel: 'Correo electrónico',
          emailPlaceholder: 'tu@ejemplo.com',
          cityLabel: 'Ciudad',
          cities: ['Quito', 'Guayaquil', 'Cuenca', 'Otra ciudad'],
          messageLabel: '¿En qué te ayudamos?',
          messagePlaceholder: 'Cuéntanos sobre tu solicitud de servicio o postulación como técnico...',
          submit: 'Enviar mensaje',
          errorRequired: 'Por favor ingresa tu nombre, un correo válido y un mensaje.',
          successTitle: 'Mensaje listo para soporte de Camellito',
          successBody:
            'Gracias, {name}. Tu consulta como {topic} en {city} quedó registrada en esta vista previa. También puedes escribir directo a hola@camellito.ec.',
          sendAnother: 'Enviar otro mensaje',
        },
      },
    },
  },
}
