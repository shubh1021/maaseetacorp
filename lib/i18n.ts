export type Language = "en" | "hi";

export interface ContentDictionary {
  nav: {
    brand: string;
    home: string;
    vision: string;
    role: string;
    guidelines: string;
    apply: string;
    faq: string;
    toggleLabel: string;
  };
  hero: {
    presenting: string;
    title: string;
    seriesTag: string;
    huntTitle: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    facts: {
      label: string;
      detail: string;
    }[];
  };
  vision: {
    eyebrow: string;
    statement: string;
    heading: string;
    paragraphs: string[];
    caption: string;
  };
  role: {
    eyebrow: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    highlights: {
      label: string;
      value: string;
    }[];
    imageCaption: string;
  };
  process: {
    eyebrow: string;
    heading: string;
    subheading: string;
    stages: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  guidelines: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: {
      title: string;
      rule: string;
      detail: string;
    }[];
    reviewNote: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  cta: {
    eyebrow: string;
    heading: string;
    huntTitle: string;
    subheading: string;
    button: string;
  };
  application: {
    eyebrow: string;
    heading: string;
    subheading: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      age: string;
      ageNote: string;
      country: string;
      countryPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      language: string;
      languageOptions: { value: string; label: string }[];
      videoUrl: string;
      videoUrlPlaceholder: string;
      videoDurationNote: string;
      notes: string;
      notesPlaceholder: string;
      confirmAge: string;
      submit: string;
      submitting: string;
    };
    successTitle: string;
    successMessage: string;
    submitAnother: string;
    errors: {
      required: string;
      underAge: string;
      invalidEmail: string;
    };
  };
  footer: {
    campaignName: string;
    presentedBy: string;
    org1: string;
    org2: string;
    tagline: string;
    copyright: string;
  };
}

export const CONTENT: Record<Language, ContentDictionary> = {
  en: {
    nav: {
      brand: "MAA SEETA KI KHOJ",
      home: "Home",
      vision: "The Vision",
      role: "The Role",
      guidelines: "Audition Guidelines",
      apply: "Apply",
      faq: "FAQ",
      toggleLabel: "हिंदी",
    },
    hero: {
      presenting: "RAMAYAN RESEARCH COUNCIL × SHRI SATYAA SAI FILMS PRESENT",
      title: "MAA SEETA",
      seriesTag: "WEB SERIES",
      huntTitle: "MAA SEETA TALENT HUNT",
      subtitle:
        "An international search for the actress who will portray Maa Seeta in an upcoming web series.",
      primaryCta: "BEGIN YOUR AUDITION",
      secondaryCta: "DISCOVER THE STORY",
      facts: [
        { label: "Global Reach", detail: "Worldwide applications" },
        { label: "Eligibility", detail: "18+ applicants" },
        { label: "Audition Tape", detail: "3–5 minute audition" },
        { label: "Languages", detail: "English and Hindi" },
        { label: "Selection", detail: "Manual casting review" },
      ],
    },
    vision: {
      eyebrow: "THE VISION",
      statement: "An Eternal Saga of Grace, Compassion & Quiet Strength.",
      heading: "A Global Search for a Timeless Presence",
      paragraphs: [
        "Presented jointly by the Ramayan Research Council and Shri Satyaa Sai Films, Maa Seeta Ki Khoj is an international casting initiative dedicated to discovering the actress who will embody Maa Seeta in an upcoming web series.",
        "Rather than limiting our search to conventional circles, we open our doors to performers across the world—inviting voices in both English and Hindi to bring depth, dignity, and quiet strength to one of the most revered figures in human heritage.",
        "Every submission is received with care and reviewed manually by our casting team, honouring the artistry and dedication of each applicant.",
      ],
      caption: "Mithila Courtyard — Architectural & Atmospheric Study",
    },
    role: {
      eyebrow: "THE OPPORTUNITY",
      title: "The Lead Role: Maa Seeta",
      subtitle:
        "One lead role at the heart of an upcoming international web series.",
      paragraphs: [
        "This casting campaign is dedicated exclusively to casting the single lead role of Maa Seeta. We are seeking a performer capable of conveying grace, resilience, warmth, and inner stillness on screen.",
        "Whether you are an established stage or screen actress or an emerging talent stepping forward for the first time, your audition stands on the merit of your performance alone.",
      ],
      highlights: [
        { label: "Role", value: "Maa Seeta (Lead Role)" },
        { label: "Format", value: "Upcoming Web Series" },
        { label: "Casting Scope", value: "International Search" },
        { label: "Review Process", value: "Manual Casting Team Review" },
      ],
      imageCaption: "Character & Light Study — Dawn in Mithila",
    },
    process: {
      eyebrow: "AUDITION PROCESS",
      heading: "Three Stages to Your Audition",
      subheading:
        "A clear, transparent pathway from your first submission to manual review by our casting team.",
      stages: [
        {
          number: "01",
          title: "Complete your application",
          description:
            "Provide your personal details, preferred audition language (English or Hindi), and confirm you meet the 18+ age requirement.",
        },
        {
          number: "02",
          title: "Upload your audition video",
          description:
            "Submit a 3–5 minute audition video showcasing your screen presence, voice, and emotional range in English or Hindi.",
        },
        {
          number: "03",
          title: "Await casting team review",
          description:
            "Every single application and audition tape is watched and evaluated manually by the official casting team.",
        },
      ],
    },
    guidelines: {
      eyebrow: "AUDITION GUIDELINES",
      heading: "Official Eligibility & Submission Standards",
      subheading:
        "Please review these four core requirements carefully before preparing and submitting your audition.",
      items: [
        {
          title: "Minimum Age",
          rule: "18 Years or Older",
          detail:
            "Applicants must be at least 18 years old at the time of submitting their application.",
        },
        {
          title: "Video Duration",
          rule: "3–5 Minutes",
          detail:
            "Your audition video must be between 3 and 5 minutes in length.",
        },
        {
          title: "Geographic Reach",
          rule: "Worldwide Applications",
          detail:
            "Applications are accepted from performers anywhere in the world.",
        },
        {
          title: "Supported Languages",
          rule: "English & Hindi",
          detail:
            "Both the application and your audition performance may be submitted in English or Hindi.",
        },
      ],
      reviewNote:
        "All applications are reviewed manually by the casting team of Ramayan Research Council and Shri Satyaa Sai Films.",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      heading: "Essential Campaign Information",
      items: [
        {
          question: "Which role is this casting campaign for?",
          answer:
            "This international talent hunt is exclusively for the single lead role of Maa Seeta in the upcoming web series presented by Ramayan Research Council and Shri Satyaa Sai Films.",
        },
        {
          question: "Who is eligible to apply?",
          answer:
            "Applicants from anywhere in the world who are at least 18 years old may apply.",
        },
        {
          question: "What are the language and duration requirements for the audition video?",
          answer:
            "Your audition video must be 3–5 minutes long and performed in either English or Hindi.",
        },
        {
          question: "How are applications evaluated?",
          answer:
            "Every submitted application and audition video is reviewed manually by the casting team.",
        },
      ],
    },
    cta: {
      eyebrow: "THE CALLING",
      heading: "YOUR JOURNEY BEGINS HERE.",
      huntTitle: "MAA SEETA TALENT HUNT",
      subheading: "Apply for the lead role.",
      button: "SUBMIT YOUR AUDITION",
    },
    application: {
      eyebrow: "OFFICIAL APPLICATION",
      heading: "Submit Your Audition",
      subheading:
        "Complete the form below to submit your audition for the lead role of Maa Seeta. All applications are reviewed manually by our casting team.",
      fields: {
        fullName: "Full Name",
        fullNamePlaceholder: "Enter your full name",
        age: "Age (Must be 18+)",
        ageNote: "Minimum age: 18 years",
        country: "Country / City of Residence",
        countryPlaceholder: "e.g., India, United Kingdom, United States",
        email: "Email Address",
        emailPlaceholder: "you@example.com",
        language: "Audition Language",
        languageOptions: [
          { value: "English", label: "English" },
          { value: "Hindi", label: "Hindi" },
          { value: "Both", label: "Both English & Hindi" },
        ],
        videoUrl: "Audition Video Link (3–5 minutes)",
        videoUrlPlaceholder: "https://... (Unlisted YouTube, Vimeo, or Google Drive link)",
        videoDurationNote: "Ensure your video is 3–5 minutes long and accessible for manual review.",
        notes: "Brief Introduction (Optional)",
        notesPlaceholder: "Share a brief note about your background or performance...",
        confirmAge: "I confirm that I am at least 18 years old and that my audition video is 3–5 minutes in length.",
        submit: "SUBMIT YOUR AUDITION",
        submitting: "SUBMITTING APPLICATION...",
      },
      successTitle: "Application Received",
      successMessage:
        "Thank you for applying to Maa Seeta Ki Khoj. Your application has been logged and will be reviewed manually by the casting team.",
      submitAnother: "Submit another application",
      errors: {
        required: "Please complete all required fields.",
        underAge: "Applicants must be at least 18 years old.",
        invalidEmail: "Please enter a valid email address.",
      },
    },
    footer: {
      campaignName: "MAA SEETA KI KHOJ",
      presentedBy: "Presented by",
      org1: "Ramayan Research Council",
      org2: "Shri Satyaa Sai Films",
      tagline:
        "An international search for the actress who will portray Maa Seeta in an upcoming web series.",
      copyright: "All applications reviewed manually by the casting team.",
    },
  },
  hi: {
    nav: {
      brand: "माँ सीता की खोज",
      home: "मुख्य पृष्ठ",
      vision: "दृष्टिकोण",
      role: "मुख्य भूमिका",
      guidelines: "दिशानिर्देश",
      apply: "आवेदन करें",
      faq: "प्रश्नोत्तर",
      toggleLabel: "English",
    },
    hero: {
      presenting: "रामायण रिसर्च काउंसिल × श्री सत्या साईं फिल्म्स प्रस्तुत करते हैं",
      title: "माँ सीता",
      seriesTag: "वेब सीरीज़",
      huntTitle: "माँ सीता की खोज",
      subtitle:
        "आगामी वेब सीरीज़ में माँ सीता की मुख्य भूमिका निभाने वाली अभिनेत्री की एक अंतरराष्ट्रीय खोज।",
      primaryCta: "अपना ऑडिशन शुरू करें",
      secondaryCta: "कथा जानें",
      facts: [
        { label: "वैश्विक आमंत्रण", detail: "विश्वभर से आवेदन" },
        { label: "पात्रता", detail: "18+ आयु के आवेदक" },
        { label: "ऑडिशन वीडियो", detail: "3–5 मिनट का वीडियो" },
        { label: "भाषाएँ", detail: "अंग्रेज़ी और हिंदी" },
        { label: "चयन प्रक्रिया", detail: "कास्टिंग टीम द्वारा मैन्युअल समीक्षा" },
      ],
    },
    vision: {
      eyebrow: "हमारा दृष्टिकोण",
      statement: "मर्यादा, करुणा और तेज की अनंत गाथा।",
      heading: "एक कालजयी उपस्थिति की वैश्विक खोज",
      paragraphs: [
        "रामायण रिसर्च काउंसिल और श्री सत्या साईं फिल्म्स द्वारा संयुक्त रूप से प्रस्तुत 'माँ सीता की खोज' एक अंतरराष्ट्रीय कास्टिंग अभियान है, जिसका उद्देश्य आगामी वेब सीरीज़ में माँ सीता की मुख्य भूमिका के लिए उपयुक्त अभिनेत्री की खोज करना है।",
        "हम विश्वभर के कलाकारों को आमंत्रित करते हैं—अंग्रेज़ी और हिंदी दोनों भाषाओं में—ताकि वे अपनी कला, गरिमा और संवेदनशीलता से इस अमर चरित्र को पर्दे पर जीवंत कर सकें।",
        "प्रत्येक आवेदन और ऑडिशन वीडियो को हमारी कास्टिंग टीम द्वारा व्यक्तिगत रूप से और सम्मानपूर्वक देखा जाता है।",
      ],
      caption: "मिथिला प्रांगण — स्थापत्य एवं प्रकाश अध्ययन",
    },
    role: {
      eyebrow: "अवसर",
      title: "मुख्य भूमिका: माँ सीता",
      subtitle: "आगामी अंतरराष्ट्रीय वेब सीरीज़ के केंद्र में एकमात्र मुख्य भूमिका।",
      paragraphs: [
        "यह कास्टिंग अभियान विशेष रूप से माँ सीता की एकमात्र मुख्य भूमिका के लिए समर्पित है। हम ऐसी अभिनेत्री की खोज कर रहे हैं जो पर्दे पर सौम्यता, दृढ़ता, करुणा और आंतरिक तेज को सहजता से अभिव्यक्त कर सके।",
        "चाहे आप एक अनुभवी अभिनेत्री हों या पहली बार मंच पर कदम रख रही हों, आपका चयन केवल आपके अभिनय और प्रस्तुति के आधार पर होगा।",
      ],
      highlights: [
        { label: "भूमिका", value: "माँ सीता (मुख्य भूमिका)" },
        { label: "माध्यम", value: "आगामी वेब सीरीज़" },
        { label: "कास्टिंग क्षेत्र", value: "अंतरराष्ट्रीय खोज" },
        { label: "समीक्षा प्रक्रिया", value: "कास्टिंग टीम द्वारा मैन्युअल समीक्षा" },
      ],
      imageCaption: "चरित्र एवं प्रकाश अध्ययन — मिथिला की भोर",
    },
    process: {
      eyebrow: "ऑडिशन प्रक्रिया",
      heading: "आपके ऑडिशन के तीन चरण",
      subheading: "आपके पहले आवेदन से लेकर कास्टिंग टीम द्वारा समीक्षा तक एक स्पष्ट और पारदर्शी प्रक्रिया।",
      stages: [
        {
          number: "01",
          title: "अपना आवेदन पूरा करें",
          description:
            "अपनी जानकारी, ऑडिशन की भाषा (अंग्रेज़ी या हिंदी) चुनें और पुष्टि करें कि आपकी आयु 18 वर्ष या उससे अधिक है।",
        },
        {
          number: "02",
          title: "अपना ऑडिशन वीडियो अपलोड करें",
          description:
            "अंग्रेज़ी या हिंदी में अपने अभिनय और भाव-भंगिमा को दर्शाता हुआ 3–5 मिनट का ऑडिशन वीडियो लिंक साझा करें।",
        },
        {
          number: "03",
          title: "कास्टिंग टीम की समीक्षा की प्रतीक्षा करें",
          description:
            "प्रत्येक आवेदन और ऑडिशन वीडियो को हमारी आधिकारिक कास्टिंग टीम द्वारा मैन्युअल रूप से देखा और परखा जाता है।",
        },
      ],
    },
    guidelines: {
      eyebrow: "ऑडिशन दिशानिर्देश",
      heading: "आधिकारिक पात्रता एवं प्रस्तुति मानक",
      subheading: "अपना ऑडिशन तैयार करने और भेजने से पहले कृपया इन चार मुख्य नियमों को ध्यानपूर्वक पढ़ें।",
      items: [
        {
          title: "न्यूनतम आयु",
          rule: "18 वर्ष या अधिक",
          detail: "आवेदन के समय आवेदक की आयु कम से कम 18 वर्ष होनी आवश्यक है।",
        },
        {
          title: "वीडियो की अवधि",
          rule: "3–5 मिनट",
          detail: "आपका ऑडिशन वीडियो 3 से 5 मिनट की अवधि का होना चाहिए।",
        },
        {
          title: "भौगोलिक सीमा",
          rule: "विश्वभर से आवेदन",
          detail: "विश्व के किसी भी देश से कलाकार इस अभियान में आवेदन कर सकते हैं।",
        },
        {
          title: "स्वीकृत भाषाएँ",
          rule: "अंग्रेज़ी और हिंदी",
          detail: "आवेदन और ऑडिशन प्रस्तुति दोनों अंग्रेज़ी या हिंदी में स्वीकार किए जाते हैं।",
        },
      ],
      reviewNote:
        "रामायण रिसर्च काउंसिल और श्री सत्या साईं फिल्म्स की कास्टिंग टीम द्वारा सभी आवेदनों की मैन्युअल समीक्षा की जाती है।",
    },
    faq: {
      eyebrow: "सामान्य प्रश्न",
      heading: "अभियान से जुड़ी प्रमुख जानकारियाँ",
      items: [
        {
          question: "यह कास्टिंग अभियान किस भूमिका के लिए है?",
          answer:
            "यह अंतरराष्ट्रीय प्रतिभा खोज विशेष रूप से रामायण रिसर्च काउंसिल और श्री सत्या साईं फिल्म्स की आगामी वेब सीरीज़ में माँ सीता की एकमात्र मुख्य भूमिका के लिए है।",
        },
        {
          question: "आवेदन करने के लिए कौन पात्र है?",
          answer:
            "विश्वभर से कोई भी आवेदक जिनकी आयु कम से कम 18 वर्ष है, आवेदन कर सकता है।",
        },
        {
          question: "ऑडिशन वीडियो की भाषा और अवधि क्या होनी चाहिए?",
          answer:
            "आपका ऑडिशन वीडियो 3–5 मिनट का होना चाहिए और अंग्रेज़ी या हिंदी में प्रस्तुत किया जाना चाहिए।",
        },
        {
          question: "आवेदनों की समीक्षा कैसे की जाती है?",
          answer:
            "प्रत्येक आवेदन और ऑडिशन वीडियो की समीक्षा कास्टिंग टीम द्वारा मैन्युअल रूप से की जाती है।",
        },
      ],
    },
    cta: {
      eyebrow: "आमंत्रण",
      heading: "आपकी यात्रा यहाँ से प्रारंभ होती है।",
      huntTitle: "माँ सीता की खोज",
      subheading: "मुख्य भूमिका के लिए आवेदन करें।",
      button: "अपना ऑडिशन जमा करें",
    },
    application: {
      eyebrow: "आधिकारिक आवेदन",
      heading: "अपना ऑडिशन जमा करें",
      subheading:
        "माँ सीता की मुख्य भूमिका के लिए अपना ऑडिशन जमा करने हेतु नीचे दिया गया फॉर्म भरें। सभी आवेदनों की समीक्षा हमारी कास्टिंग टीम द्वारा मैन्युअल रूप से की जाती है।",
      fields: {
        fullName: "पूरा नाम",
        fullNamePlaceholder: "अपना पूरा नाम लिखें",
        age: "आयु (न्यूनतम 18 वर्ष)",
        ageNote: "न्यूनतम आयु: 18 वर्ष",
        country: "देश / शहर",
        countryPlaceholder: "उदा., भारत, यूनाइटेड किंगडम, अमेरिका",
        email: "ईमेल पता",
        emailPlaceholder: "you@example.com",
        language: "ऑडिशन की भाषा",
        languageOptions: [
          { value: "English", label: "अंग्रेज़ी" },
          { value: "Hindi", label: "हिंदी" },
          { value: "Both", label: "अंग्रेज़ी और हिंदी दोनों" },
        ],
        videoUrl: "ऑडिशन वीडियो लिंक (3–5 मिनट)",
        videoUrlPlaceholder: "https://... (यूट्यूब, विमियो या गूगल ड्राइव लिंक)",
        videoDurationNote: "सुनिश्चित करें कि वीडियो 3–5 मिनट का हो और समीक्षा के लिए खुला हो।",
        notes: "संक्षिप्त परिचय (वैकल्पिक)",
        notesPlaceholder: "अपने अभिनय अनुभव या प्रस्तुति के बारे में संक्षिप्त जानकारी लिखें...",
        confirmAge:
          "मैं पुष्टि करती हूँ कि मेरी आयु कम से कम 18 वर्ष है और मेरा ऑडिशन वीडियो 3–5 मिनट की अवधि का है।",
        submit: "अपना ऑडिशन जमा करें",
        submitting: "आवेदन जमा हो रहा है...",
      },
      successTitle: "आवेदन प्राप्त हुआ",
      successMessage:
        "माँ सीता की खोज में आवेदन करने के लिए धन्यवाद। आपका आवेदन दर्ज कर लिया गया है और कास्टिंग टीम द्वारा इसकी मैन्युअल समीक्षा की जाएगी।",
      submitAnother: "एक और आवेदन जमा करें",
      errors: {
        required: "कृपया सभी आवश्यक फ़ील्ड भरें।",
        underAge: "आवेदकों की आयु कम से कम 18 वर्ष होनी चाहिए।",
        invalidEmail: "कृपया एक मान्य ईमेल पता दर्ज करें।",
      },
    },
    footer: {
      campaignName: "माँ सीता की खोज",
      presentedBy: "प्रस्तुतकर्ता",
      org1: "रामायण रिसर्च काउंसिल",
      org2: "श्री सत्या साईं फिल्म्स",
      tagline:
        "आगामी वेब सीरीज़ में माँ सीता की भूमिका निभाने वाली अभिनेत्री की एक अंतरराष्ट्रीय खोज।",
      copyright: "सभी आवेदनों की कास्टिंग टीम द्वारा मैन्युअल समीक्षा की जाती है।",
    },
  },
};
