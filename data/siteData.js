// ============================================================
// CGI Jaffna — All Site Content Data
// ============================================================

export const siteInfo = {
  name: "Consulate General of India",
  location: "Jaffna, Sri Lanka",
  fullName: "Consulate General of India, Jaffna, Sri Lanka",
  address: "14 Maruthady Lane, Nallur, Jaffna (Sri Lanka)",
  phone: "0094 21 222 0504 / 5",
  fax: "0094 21 222 0503",
  workingHours: "09:00 hours to 17:30 hours (Monday to Friday)",
  jurisdiction: "Jaffna, Killinochchi, Mullaitivu, Mannar, Vavuniya",
  social: {
    facebook: "https://www.facebook.com/cgijaffna",
    twitter: "https://twitter.com/CGJaffna",
  },
};

export const consulGeneral = {
  name: "Shri Sai Murali S.",
  title: "Consul General",
  phone: "00-94-773238986",
  profileLink: "https://www.cgijaffna.gov.in/page/display/20",
  speechesLink: "https://www.cgijaffna.gov.in/page/display/145",
  message:
    "Welcome to the Consulate General of India in Jaffna. Our mission is to serve the Indian diaspora and strengthen the deep-rooted bilateral ties between India and Sri Lanka. We are committed to providing efficient consular services, fostering cultural exchanges, and advancing economic cooperation in the Northern Province of Sri Lanka. The historic bonds between India and Sri Lanka are nurtured through our shared heritage, language, culture, and people-to-people contacts.",
};

export const navigationMenu = [
  { label: "Home", href: "/" },
  {
    label: "Consulate General",
    href: "#",
    children: [
      { label: "Consul General", href: "/page/consul-general" },
      { label: "Officer List", href: "/page/officer-list" },
      { label: "Former Consuls General", href: "/page/former-consuls" },
      { label: "Location of the Consulate", href: "/page/location" },
      { label: "Jurisdiction", href: "/page/jurisdiction" },
      { label: "Library", href: "/page/library" },
      { label: "Classes at India Corner", href: "/page/india-corner" },
      { label: "Holiday List", href: "/page/holiday-list" },
      {
        label: "Contact High Commission & Consulates",
        href: "/page/contact-hc",
      },
      { label: "Right To Information", href: "/page/rti" },
    ],
  },
  {
    label: "Visa",
    href: "#",
    children: [
      { label: "Online Visa Application", href: "/page/visa-application" },
      { label: "Visa Categories", href: "/page/visa-categories" },
      {
        label: "Visa Instructions",
        href: "https://indianvisaonline.gov.in/visa/instruction.html",
        external: true,
      },
      { label: "Visa Fees", href: "/page/visa-fees" },
      {
        label: "E-Visa",
        href: "https://indianvisaonline.gov.in/evisa/tvoa.html",
        external: true,
      },
      {
        label: "Registration for Indian Citizenship",
        href: "/page/citizenship",
      },
      {
        label: "e-FRRO - Visa Help in India",
        href: "https://indianfrro.gov.in/eservices/home.jsp",
        external: true,
      },
      { label: "Emergency Visa", href: "/page/emergency-visa" },
    ],
  },
  {
    label: "Passport & Consular",
    href: "#",
    children: [
      { label: "Passport & Consular Services", href: "/page/passport" },
      { label: "OCI Card Scheme", href: "/page/oci" },
      { label: "Know India Programme (KIP)", href: "/page/kip" },
      {
        label: "OCI Miscellaneous Services",
        href: "https://ociservices.gov.in/",
        external: true,
      },
      { label: "Application Forms", href: "/page/forms" },
      { label: "Registration of Indian Nationals", href: "/page/registration" },
      { label: "Voting Rights Abroad", href: "/page/voting-rights" },
    ],
  },
  {
    label: "India-Sri Lanka",
    href: "#",
    children: [
      { label: "Bilateral Relations", href: "/page/bilateral" },
      { label: "Economic & Trade Engagement", href: "/page/economic" },
      { label: "Educational Relations", href: "/page/educational" },
      { label: "Bilateral Documents", href: "/page/documents" },
      { label: "Cultural Relations", href: "/page/cultural" },
      { label: "Indian Housing Project", href: "/page/housing-project" },
      { label: "Projects", href: "/page/projects" },
    ],
  },
  {
    label: "Education",
    href: "#",
    children: [
      { label: "Studying in India", href: "/page/studying-india" },
      { label: "For Students", href: "/page/students" },
      {
        label: "ICCR Scholarship Schemes",
        href: "https://a2ascholarships.iccr.gov.in/",
        external: true,
      },
    ],
  },
  {
    label: "Media Center",
    href: "#",
    children: [
      { label: "Announcements", href: "https://www.cgijaffna.gov.in/announcements/all_announcements/", external: true },
      { label: "Tenders", href: "https://www.cgijaffna.gov.in/tenders/all_tenders/", external: true },
      { label: "Press Release", href: "https://www.cgijaffna.gov.in/news/all_press_release/", external: true },
      { label: "Photo Gallery", href: "https://www.cgijaffna.gov.in/album/all_albums", external: true },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

export const heroSlides = [
  {
    id: 1,
    title: "Celebration of International Women's Day 2026 at JTCC",
    subtitle: "Empowering women through cultural diplomacy",
    link: "#",
    image: "/images/banner1.jpeg",
  },
  {
    id: 2,
    title: "St. Anthony's Feast at Katchatheevu",
    subtitle: "Celebrating shared cultural heritage between India & Sri Lanka",
    link: "#",
    image: "/images/banner2.jpeg",
  },
  {
    id: 3,
    title: "Celebration of World Hindi Day 2026",
    subtitle: "Promoting Hindi at the University of Vavuniya",
    link: "#",
    image: "/images/banner3.jpeg",
  },
  {
    id: 4,
    title: "Celebration of the 77th Republic Day of India",
    subtitle: "Unity, heritage and the spirit of a democratic nation",
    link: "#",
    image: "/images/banner4.jpeg",
  },
  {
    id: 5,
    title: "ITEC Day Celebration at JTCC",
    subtitle:
      "60 years of India's Technical & Economic Cooperation Programme",
    link: "#",
    image: "/images/banner5.jpeg",
  },
];

export const announcements = [
  {
    title:
      "Tender for the hosting, maintenance, and management of the website of the Consulate General of India, Jaffna",
    date: "2026-04-10",
    link: "https://www.cgijaffna.gov.in/announcements/detail/157",
  },
  {
    title:
      "Tender for Annual Maintenance Contract for Housekeeping/Cleaning services at Consulate General of India, Jaffna",
    date: "2026-04-05",
    link: "https://www.cgijaffna.gov.in/announcements/detail/156",
  },
  {
    title: "APPLICATION FOR THE POST OF LIBRARIAN",
    date: "2026-03-28",
    link: "https://www.cgijaffna.gov.in/announcements/detail/155",
  },
  {
    title:
      "Revision of visa fee for Sri Lankan and Foreign nationals from 01 April 2025 for visiting India",
    date: "2025-04-01",
    link: "https://www.cgijaffna.gov.in/announcements/detail/154",
  },
  {
    title: "Launch of e-Clearance for Afterlife Remains (eCARe) Portal",
    date: "2025-03-15",
    link: "https://www.cgijaffna.gov.in/announcements/detail/153",
  },
  {
    title:
      "Inviting applications for fully funded scholarship schemes by Government of India exclusively for Sri Lankan nationals",
    date: "2025-02-20",
    link: "https://www.cgijaffna.gov.in/announcements/detail/151",
  },
  {
    title: "The Indian Visa Service Application Centre in Jaffna reopens",
    date: "2025-01-10",
    link: "https://www.cgijaffna.gov.in/announcements/detail/127",
  },
];

export const pressReleases = {
  "Press Release": [
    {
      title: "Nalanda University Admissions 2026",
      date: "2026-03-15",
      link: "https://www.cgijaffna.gov.in/news/press_detail/350",
    },
    {
      title: "Consulate of India, Jaffna hosts 77th Republic Day Reception",
      date: "2026-01-26",
      link: "https://www.cgijaffna.gov.in/news/press_detail/349",
    },
    {
      title: "Consulate of India, Jaffna Celebrates 77th Republic Day of India",
      date: "2026-01-26",
      link: "https://www.cgijaffna.gov.in/news/press_detail/348",
    },
    {
      title: "Indian Assistance post Cyclone Ditwah",
      date: "2026-01-10",
      link: "https://www.cgijaffna.gov.in/news/press_detail/347",
    },
    {
      title: "India AI Impact Summit 2026",
      date: "2026-01-05",
      link: "https://www.cgijaffna.gov.in/news/press_detail/346",
    },
    {
      title: "Operation Sagar Bandhu",
      date: "2025-12-20",
      link: "https://www.cgijaffna.gov.in/news/press_detail/345",
    },
    {
      title: "Pariksha Pe Charcha 9.0",
      date: "2025-12-15",
      link: "https://www.cgijaffna.gov.in/news/press_detail/344",
    },
    {
      title: 'CGI Jaffna Hosts Transformative Media Dialogue: "Press Forward: A Conversation on Journalism, Storytelling, and Technology"',
      date: "2025-11-20",
      link: "https://www.cgijaffna.gov.in/news/press_detail/343",
    },
  ],
  Consulate: [
    {
      title:
        "Consul General holds Constructive Meeting with Newly Elected Mayor of Vavuniya Municipal Council",
      date: "2025-11-15",
      link: "https://www.cgijaffna.gov.in/news/press_detail/340",
    },
    {
      title:
        "International Day of Yoga 2025 — Mega Event at Jaffna Thiruvalluvar Cultural Centre, 21 June 2025",
      date: "2025-06-21",
      link: "https://www.cgijaffna.gov.in/news/press_detail/342",
    },
    {
      title: "International Day of Yoga 2025 — Event at Mullaitivu on 20 June 2025",
      date: "2025-06-20",
      link: "https://www.cgijaffna.gov.in/news/press_detail/341",
    },
    {
      title: "Consulate General of India Hosts Tourism Conclave 2025 to Strengthen India–Sri Lanka Tourism Ties",
      date: "2025-06-18",
      link: "https://www.cgijaffna.gov.in/news/press_detail/339",
    },
  ],
  "India Sri-Lanka": [
    {
      title: "Consulate General of India Jaffna Organizes Blood Donation Camp to Mark World Blood Donor Day",
      date: "2025-06-14",
      link: "https://www.cgijaffna.gov.in/news/press_detail/337",
    },
    {
      title:
        "Humanitarian Assistance to Fishermen Societies at Mullaitivu Government Agent's Office",
      date: "2025-05-28",
      link: "https://www.cgijaffna.gov.in/news/press_detail/333",
    },
    {
      title:
        "India-Sri Lanka Joint Statement: Fostering Partnerships for a Shared Future",
      date: "2024-12-19",
      link: "https://www.cgijaffna.gov.in/gallery/album_gallery/297",
    },
    {
      title: "India Extends Relief Assistance to Flood-Affected Regions in Northern Province",
      date: "2024-12-19",
      link: "https://www.cgijaffna.gov.in/gallery/album_gallery/294",
    },
  ],
  "Trade and Investment": [
    {
      title: "Agripreneurship Roundtable at JTCC",
      date: "2025-10-15",
      link: "https://www.cgijaffna.gov.in/events/detail/752",
    },
    {
      title: "World Entrepreneurs Day & Industrial Exhibition 2025 at University of Jaffna",
      date: "2025-08-21",
      link: "https://www.cgijaffna.gov.in/events/detail/768",
    },
    {
      title:
        "Ferry Service between Nagapattinam and Kankesanthurai resumes",
      date: "2024-08-20",
      link: "https://www.cgijaffna.gov.in/gallery/album_gallery/289",
    },
  ],
};

export const quickLinks = [
  {
    title: "Visa Application",
    icon: "📋",
    href: "/page/visa-application",
    color: "#0a2f6f",
  },
  {
    title: "E-Visa",
    icon: "🌐",
    href: "https://indianvisaonline.gov.in/evisa/tvoa.html",
    color: "#1a4a9e",
  },
  {
    title: "Passport Services",
    icon: "📘",
    href: "/page/passport",
    color: "#FF8C00",
  },
  {
    title: "OCI Card",
    icon: "🪪",
    href: "/page/oci",
    color: "#138808",
  },
  {
    title: "Studying in India",
    icon: "🎓",
    href: "/page/studying-india",
    color: "#6b21a8",
  },
  {
    title: "ICCR Scholarships",
    icon: "📚",
    href: "https://a2ascholarships.iccr.gov.in/",
    color: "#b91c1c",
  },
  {
    title: "Emergency Visa",
    icon: "🚨",
    href: "/page/emergency-visa",
    color: "#c2410c",
  },
  {
    title: "Contact Us",
    icon: "📞",
    href: "/contact",
    color: "#0e7490",
  },
];

export const photoGallery = [
  {
    title:
      "India-Sri Lanka Joint Statement: Fostering Partnerships for a Shared Future",
    date: "Dec 19, 2024",
    link: "#",
  },
  {
    title:
      "High Commission Supports Underprivileged Students in Mullaitivu",
    date: "Dec 19, 2024",
    link: "#",
  },
  {
    title:
      "Commemorating 60 Years of India-Sri Lanka Capacity Building Partnership through ITEC",
    date: "Dec 19, 2024",
    link: "#",
  },
  {
    title:
      "India Extends Relief Assistance to Flood-Affected Regions in Northern Province",
    date: "Dec 19, 2024",
    link: "#",
  },
  {
    title: "Cycle Rally and Tree Plantation on Gandhi Jayanti 2024",
    date: "Oct 03, 2024",
    link: "#",
  },
  {
    title:
      "Indian Government extends LKR 3 Million in educational assistance",
    date: "Sep 27, 2024",
    link: "#",
  },
  {
    title:
      "Ferry Service between Nagapattinam and Kankesanthurai resumes",
    date: "Aug 20, 2024",
    link: "#",
  },
  {
    title: "India's 78th Independence Day Celebration at CGI, Jaffna",
    date: "Aug 16, 2024",
    link: "#",
  },
];

export const partnerLinks = [
  {
    name: "PRABHASS Portal",
    href: "https://www.prabhass.gov.in/",
  },
  {
    name: "MADAD",
    href: "https://portal1.madad.gov.in/AppConsular/welcomeLink",
  },
  {
    name: "MEA Dashboard",
    href: "https://meadashboard.gov.in/",
  },
  {
    name: "Pravasi Rishta",
    href: "https://pravasirishta.gov.in/home",
  },
  {
    name: "India Business Portal",
    href: "https://indbiz.gov.in/",
  },
  {
    name: "India Perspectives",
    href: "https://www.indiaperspectives.gov.in/en_US/",
  },
  {
    name: "Film in India",
    href: "https://www.ffo.gov.in/en",
  },
  {
    name: "Right To Information",
    href: "/page/rti",
  },
];

export const events = [
  {
    title: "Celebration of International Women's Day 2026 at JTCC",
    date: "2026-03-08",
    link: "#",
  },
  {
    title: "St. Anthony's Feast at Katchatheevu",
    date: "2026-02-15",
    link: "#",
  },
  {
    title: "Celebration of World Hindi Day 2026 at University of Vavuniya",
    date: "2026-01-10",
    link: "#",
  },
  {
    title: "Celebration of ITEC Day at JTCC",
    date: "2025-12-01",
    link: "#",
  },
  {
    title:
      "International Thirukkural Conference on Human Dignity at University of Vavuniya",
    date: "2025-11-15",
    link: "#",
  },
];

export const popupAnnouncement = {
  title: "Important Notice",
  content:
    "Inviting applications for fully funded scholarship schemes by Government of India exclusively for Sri Lankan nationals. Apply through ICCR portal.",
  link: "https://a2ascholarships.iccr.gov.in/",
  linkText: "Apply Now →",
  secondaryTitle: "Visa Fee Revision",
  secondaryContent:
    "Revision of visa fee for Sri Lankan and Foreign nationals effective from 01 April 2025 for visiting India.",
  secondaryLink: "#",
};
