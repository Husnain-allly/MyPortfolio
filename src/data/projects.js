// Your projects. They appear on the Home page (first 6), the Portfolio page
// (all), and each gets its own detail page at /portfolio/<project-title>.
// Order here = order on the site, so put your best work first.
//
// TO ADD A PROJECT: copy this block, paste it into the list, and fill it in.
// Only "title", "description" and "techStack" are required; leave out any
// field you don't have. Screenshots go in /public (e.g. /public/my-app.png).
//
//   {
//     title: "My New App",
//     role: "Independent Project",
//     date: "Jan 2026 - Mar 2026",
//     description: "One or two sentences shown on the project card.",
//     image: "/my-app.png",
//     githubUrl: "https://github.com/Husnain-allly/my-new-app",
//     demoUrl: "https://my-new-app.com",
//     problem: "What problem it solves.",
//     solution: "How it solves it.",
//     techStack: ["React", "Node.js"],
//     features: [
//       { title: "Feature name", description: "What it does." },
//     ],
//   },

export const projects = [
  {
    title: "AlNoor EdTech",
    role: "Independent Full-Stack Developer",
    description: "A full-stack web product I designed, built and deployed independently with React, Node.js/Express and Firebase, bridging Islamic tradition and modern life with structured, actionable educational resources.",
    image: "/alnooredtech.jpg",
    githubUrl: "https://github.com/Husnain-allly/Alnooredtech",
    demoUrl: "https://alnooredtech.com/",
    problem: "Accessing clear, structured Islamic knowledge that is relevant to modern life can be challenging for many learners.",
    solution: "Designed, built and deployed a full-stack web product using React, Node.js/Express and Firebase/Firestore, implementing authentication, admin workflows, REST APIs, responsive UI features and production deployment.",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "Firebase/Firestore",
      "Tailwind CSS"
    ],
    features: [
      {
        title: "Secure Checkout",
        description: "Checkout across PayPal, Safepay and Cash on Delivery with server-side validation and idempotent order handling."
      },
      {
        title: "Operational Workflows",
        description: "Courier-service integration and protected admin access for managing orders and content."
      },
      {
        title: "Authentication & REST APIs",
        description: "User authentication, admin workflows and REST APIs built on Node.js/Express and Firebase/Firestore."
      },
      {
        title: "Responsive Design",
        description: "Works seamlessly on desktop and mobile devices."
      }
    ]
  },
  {
    title: "SpecBot",
    role: "Final Year Project",
    date: "Oct 2024 - May 2025",
    description: "SpecBot is an intelligent tool that transforms sequential C/C++ code into optimized parallel code by leveraging hardware specifications. Boosts performance and reduces resource consumption.",
    image: "/specbot.png",
    githubUrl: "https://github.com/Husnain-allly/SpecBot",
    demoUrl: "https://youtu.be/UfYBcB5sBDk",
    problem: "Sequential C/C++ code often does not fully utilize modern hardware capabilities, leading to inefficient performance.",
    solution: "Developed code-parallelization components using parsing, dependency analysis and OpenMP, with Python/Flask integration, testing, debugging and serial-vs-parallel performance evaluation.",
    techStack: [
      "C/C++",
      "OpenMP",
      "Python",
      "Flask",
      "Firebase"
    ],
    features: [
      {
        title: "Code Parallelization",
        description: "Automatically transforms sequential code into optimized parallel code."
      },
      {
        title: "Hardware-Aware Optimization",
        description: "Tailors parallelization to leverage available hardware efficiently."
      },
      {
        title: "Performance Boost",
        description: "Reduces resource consumption and execution time."
      }
    ]
  },

  {
    title: "Baek Ordering Page",
    description: "Ordering page for Baek, a home bakery in Gujranwala selling handmade cookies and cinnamon rolls. Customers build a box from the menu, watch the total update as they go, and send the whole order to WhatsApp already typed out.",
    image: "/baek.jpg",
    demoUrl: "https://baekpakistan.netlify.app/",
    copyRightInfo: "Website designed and built by Husnain Ali. The Baek name, photos and content belong to the business.",
    problem: "Taking cookie and cinnamon roll orders one message at a time is slow — the baker has to ask for items, quantities, delivery or pickup, address and timing before she can even quote a total.",
    solution: "A tap-to-add menu with quantity steppers and a live cart that collects name, phone, delivery or pickup, address and timing, then opens WhatsApp with the full order and running total already written out.",
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "WhatsApp",
      "Netlify"
    ],
    features: [
      {
        title: "Tap-to-Add Menu",
        description: "Cookies, premium cookies and cinnamon rolls with quantity steppers and per-item pricing."
      },
      {
        title: "Live Cart & Total",
        description: "A slide-out order drawer that keeps a running total as items are added or removed."
      },
      {
        title: "Order on WhatsApp",
        description: "Sends the itemised order, customer details and total as one pre-filled WhatsApp message."
      },
      {
        title: "Delivery or Pickup",
        description: "Toggle between city-wide delivery and pickup, with address and preferred time captured in the same form."
      }
    ]
  },
  {
    title: "Broadway Bakery Cake Enquiry Page",
    description: "Custom cake enquiry page for Broadway Bakery, a women-run home bakery in Lahore, with a filterable cake gallery and a guided brief form that sends everything the bakery needs to quote over WhatsApp.",
    image: "/broadway-bakery.jpg",
    demoUrl: "https://broadway-bakery.netlify.app/",
    copyRightInfo: "Website designed and built by Husnain Ali. The Broadway Bakery name, photos and content belong to the business.",
    problem: "Quoting a custom cake takes a lot of details (occasion, date, guest count, theme, budget, delivery), and collecting them piece by piece in chat slows everything down.",
    solution: "A guided \"Plan your cake\" form that collects the full brief in about two minutes, flags anything still missing, and sends it as a single WhatsApp message.",
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "WhatsApp",
      "Netlify"
    ],
    features: [
      {
        title: "Filterable Gallery",
        description: "Recent cakes filterable by kids’ parties, celebrations and showpieces."
      },
      {
        title: "Guided Cake Brief",
        description: "Occasion, date, guest count, theme, cake message, budget and delivery choices in one form."
      },
      {
        title: "Missing-Field Checks",
        description: "Shows what is still needed before the brief can be sent."
      },
      {
        title: "How It Works & FAQ",
        description: "Four-step ordering process and answers to common questions about notice, delivery and payment."
      }
    ]
  },
  {
    title: "VC’s Fine Detailing Booking Page",
    description: "Booking page for VC’s Fine Automotive Detailing, a mobile detailing business in Columbus, Ohio. Customers choose their vehicle size, packages and add-ons, see a live estimate, and book with a pre-filled text message.",
    image: "/vcs-fine-detailing.jpg",
    demoUrl: "https://vcsfinedetailing.netlify.app/",
    copyRightInfo: "Website designed and built by Husnain Ali. The VC’s Fine Automotive Detailing name, photos and content belong to the business.",
    problem: "Detailing prices depend on vehicle size, package and add-ons, which makes quoting and booking over the phone slow for both the business and its customers.",
    solution: "An interactive service menu with size-based pricing and a live estimate, plus a booking form that opens a text message with the service, day, time window, location and vehicle already filled in.",
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "SMS",
      "Netlify"
    ],
    features: [
      {
        title: "Size-Based Pricing",
        description: "Sedan, SUV or truck selection updates the price of every package."
      },
      {
        title: "Packages & Add-ons",
        description: "Interior, exterior and full details, add-ons, and baby car seat cleaning with a running estimate."
      },
      {
        title: "Book by Text",
        description: "Day and time-window picker that opens a pre-filled SMS, with call and email as alternatives."
      },
      {
        title: "Recent Work & FAQ",
        description: "Gallery of real jobs and answers to common booking questions."
      }
    ]
  },
  {
    title: "Coalpigroupsrl",
    description: "Coalpigroupsrl is a company specialized in the global trade of three-phase electric motors, offering reliable, high-performance, and tailor-made solutions for industrial needs.",
    image: "/coalpigroup.jpg",
    githubUrl: "https://github.com/Husnain-allly/Collapigroup",
    demoUrl: "https://coalpigroupsrl.com/",
    problem: "Industrial clients need reliable, customized solutions for three-phase electric motors, which are hard to find globally.",
    solution: "Coalpigroupsrl provides a global network of high-quality motors, tailored solutions, and innovative approaches for industrial clients.",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS"
    ],
    features: [
      {
        title: "Custom Solutions",
        description: "Tailor-made motor solutions for various industrial needs."
      },
      {
        title: "Global Network",
        description: "Access to international partners for sourcing and delivery."
      },
      {
        title: "Professionalism & Reliability",
        description: "Strong focus on quality, innovation, and sustainable partnerships."
      }
    ]
  },
  {
    title: "Auto-Timetable-Generation",
    description: "Creates an optimized weekly timetable using a genetic algorithm (GA), taking into account course clashes, room availability, and professor schedules.",
    image: "/auto-timetable.png",
    githubUrl: "https://github.com/Husnain-allly/Auto-Timetable-Generation",
    demoUrl: "",
    problem: "Manual timetable creation is time-consuming and prone to conflicts.",
    solution: "Automatically generates an optimal timetable using GA with binary encoding and fitness calculations.",
    techStack: [
      "Python",
      "Jupyter Notebook",
      "Docker"
    ],
    features: [
      {
        title: "Genetic Algorithm",
        description: "Iteratively improves timetable quality using evolutionary methods."
      },
      {
        title: "Fitness Calculation",
        description: "Evaluates schedules for clashes, room availability, and professor constraints."
      },
      {
        title: "Docker Deployment",
        description: "Environment setup via Docker for consistent execution."
      }
    ]
  },
  {
    title: "Sports-Hub",
    description: "Developed the front end of a Sports Hub application using React, with user authentication, dynamic content display, and responsive design for enhanced user interaction.",
    image: "/sports-hub.png",
    githubUrl: "https://github.com/Husnain-allly/Sports-Hub",
    demoUrl: "",
    problem: "Sports enthusiasts need a centralized platform for news, scores, and vendor information.",
    solution: "A responsive React application with real-time updates and dynamic content to improve accessibility and engagement.",
    techStack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Firebase"
    ],
    features: [
      {
        title: "Live Scores & Updates",
        description: "Provides real-time sports news and scores."
      },
      {
        title: "User Authentication",
        description: "Secured access and personalized user experience."
      },
      {
        title: "Responsive Design",
        description: "Works seamlessly across devices."
      }
    ]
  },
  {
    title: "Brick-Breaker",
    description: "An x86 Assembly-based game that tracks scores, manages levels, and provides player feedback. Built to run using assemblers like MASM or NASM and playable via DOSBox emulator.",
    image: "/brick-breaker.png",
    githubUrl: "https://github.com/Husnain-allly/Brick-Breaker",
    demoUrl: "",
    problem: "Developing interactive games in low-level assembly requires careful memory, logic, and performance management.",
    solution: "Brick-Breaker demonstrates efficient assembly programming by handling player lives, levels, and score tracking within limited hardware resources.",
    techStack: [
      "x86 Assembly",
      "MASM",
      "NASM",
      "DOSBox"
    ],
    features: [
      {
        title: "Score Tracking",
        description: "Tracks and updates player scores in real-time."
      },
      {
        title: "Level Progression",
        description: "Implements multiple difficulty levels with increasing challenge."
      },
      {
        title: "User Feedback System",
        description: "Displays messages like 'GAME OVER' and 'PRESS ANY KEY TO PLAY' for an engaging experience."
      }
    ]
  }
];
