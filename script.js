/**
 * ANUSHKA RAJ — DEVELOPER PORTFOLIO
 * Pure Vanilla JavaScript: Navigation, Reveal, Tilt, Magnetic CTAs, Modals & Form Validation
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  // =========================================================================
  // PROJECT DATA REGISTRY (Verified Projects — No Fabricated Claims)
  // =========================================================================
  const PROJECTS_DATA = {
    'repright-ai': {
      category: 'AI & Computer Vision · Desktop Application',
      title: 'RepRight AI — AI-Powered Exercise Form Analysis',
      image: 'assets/projects/repright-ai/screenshots/repright-main-dashboard.png',
      imageAlt: 'RepRight AI real-time biomechanics and exercise form desktop interface',
      description:
        'A Python desktop application using YOLOv8 pose detection to analyze exercise movements and provide posture and form feedback. Includes workout analysis logic, performance metrics and diagnostic report generation.',
      sampleNotice:
        'Displayed performance figures, workout debrief metrics, and nutrition profile values represent sample demonstration-session output (with personal profile fields anonymized).',
      gallery: [
        {
          src: 'assets/projects/repright-ai/screenshots/repright-main-dashboard.png',
          alt: 'RepRight AI main desktop dashboard displaying real-time biomechanical posture reference and workout controls',
          label: 'Main Application',
          caption: 'Real-time Biomechanics and Exercise Form Learning Platform.',
          sampleTag: 'Desktop UI',
          featured: true
        },
        {
          src: 'assets/projects/repright-ai/screenshots/repright-nutrition-dashboard-anonymized.png',
          alt: 'RepRight AI Personalized Nutrition and Diet Intelligence module with anonymized demonstration profile',
          label: 'Nutrition Module',
          caption: 'Personalized Nutrition and Diet Intelligence.',
          sampleTag: 'Anonymized Demo Profile',
          featured: false
        },
        {
          src: 'assets/projects/repright-ai/screenshots/repright-session-report.png',
          alt: 'RepRight AI Session Performance Intelligence and Debrief report showing sample demonstration workout metrics',
          label: 'Performance Report',
          caption: 'Session Performance Intelligence and Debrief.',
          sampleTag: 'Sample Demo Output',
          featured: false
        }
      ],
      insideApp: [
        {
          title: 'Real-Time Exercise Monitoring',
          desc: 'Provides live workout controls (Start, Stop, Reset), exercise protocol selection, and active optical tracking standby.'
        },
        {
          title: 'YOLOv8-Based Pose Detection',
          desc: 'Integrates Ultralytics YOLOv8 pose estimation with OpenCV and PyTorch inside a CustomTkinter desktop interface.'
        },
        {
          title: 'Biomechanical Analysis',
          desc: 'Displays target joint angles, posture reference standards, movement trajectory stability, and coaching cues.'
        },
        {
          title: 'Workout Statistics & Performance Reporting',
          desc: 'Tracks clean repetitions, session form score, consistency score, and generates exportable debrief reports.'
        },
        {
          title: 'Nutrition & Recovery Dashboard',
          desc: 'Includes daily calorie and macronutrient targets, hydration logging, post-workout recovery guidance, and meal plans.'
        }
      ],
      technologies: ['Python', 'OpenCV', 'YOLOv8', 'PyTorch', 'CustomTkinter'],
      githubUrl: 'https://github.com/anushkaaa196'
    },
    'lost-found': {
      category: 'Web Development · University Application',
      title: 'University Lost and Found Portal',
      image: 'assets/projects/lost-found.png',
      imageAlt: 'University Lost and Found Portal web interface',
      description:
        'A university web application featuring user login and categorized lost/found item reporting.',
      highlights: [
        'Supports authenticated user login for campus students and reporting workflows.',
        'Organizes lost and found belongings by category for clearer discovery.',
        'Connects web frontend (HTML, CSS, JavaScript) with MongoDB and MySQL storage.'
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'MongoDB', 'MySQL'],
      githubUrl: 'https://github.com/anushkaaa196'
    },
    'smart-traffic': {
      category: 'IoT & Embedded Systems · Hardware Prototype',
      title: 'Smart Traffic Management System',
      image: 'assets/projects/smart-traffic.png',
      imageAlt: 'Smart Traffic Management System ESP32 prototype visual',
      description:
        'An ESP32-based prototype that monitors traffic using ultrasonic and IR sensors and controls traffic-light indicators.',
      note: 'Planned Extensions (not implemented): Camera-based vehicle detection and traffic analysis.',
      highlights: [
        'Monitors lane traffic activity using ultrasonic and IR sensors.',
        'Drives adaptive traffic-light indicators through an ESP32 controller.',
        'Scope note: Camera-based vehicle detection and traffic analysis are planned extensions, not implemented features.'
      ],
      technologies: ['ESP32', 'Ultrasonic Sensors', 'IR Sensors', 'Traffic-Light Indicators'],
      githubUrl: 'https://github.com/anushkaaa196'
    },
    'smart-anti-theft': {
      category: 'IoT & Embedded Systems · Security Prototype',
      title: 'Smart Anti-Theft Security System Using Arduino and PIR Sensor',
      description:
        'This is an Arduino-based smart anti-theft security system designed to detect unauthorized movement using a PIR motion sensor and activate an audible alert through a buzzer. The project is demonstrated using a miniature house model with the electronic components integrated inside the structure.',
      note: 'Planned Extensions (not implemented): GSM and GPS modules.',
      gallery: [
        {
          src: 'assets/projects/anti-theft/screenshots/anti-theft-model-overview-safe.jpeg',
          alt: 'Smart Anti-Theft System miniature house model with front-mounted PIR motion sensor, top schematic diagram, and external buzzer enclosure (privacy-safe photo)',
          label: 'Complete Model',
          caption: 'Smart Anti-Theft System – Complete Model',
          tag: 'Privacy-Safe Photo',
          featured: true
        },
        {
          src: 'assets/projects/anti-theft/screenshots/anti-theft-internal-hardware.jpeg',
          alt: 'Internal electronics inside the Smart Anti-Theft enclosure showing Arduino Uno, 9V battery via barrel jack, and jumper wire connections',
          label: 'Internal Hardware',
          caption: 'Internal Arduino Hardware and Circuit Setup',
          tag: 'Internal Circuit',
          featured: false
        }
      ],
      hardwareTable: [
        { component: 'Arduino Uno', role: 'Central microcontroller board inside the enclosure that receives and processes the PIR sensor signal and drives the buzzer.' },
        { component: 'PIR Motion Sensor', role: 'Passive infrared sensor mounted at the front of the miniature house to detect unauthorized movement in the monitored area.' },
        { component: 'Buzzer', role: 'External audible alert transducer mounted on the enclosure to sound an alarm when motion is detected.' },
        { component: 'Push Button', role: 'Physical push button / switch mounted on the side of the enclosure as part of the hardware assembly (exact software vs. power-switching role is not documented without source firmware).' },
        { component: 'Battery / Power Supply', role: '9V battery connected through a barrel-jack lead to power the Arduino Uno inside the enclosure.' },
        { component: 'Connecting Wires', role: 'Jumper and power leads interconnecting the PIR sensor, Arduino Uno, buzzer, switch, and battery.' }
      ],
      detailSections: [
        {
          heading: '1. Project Overview',
          body: 'This is an Arduino-based smart anti-theft security system designed to detect unauthorized movement using a PIR motion sensor and activate an audible alert through a buzzer. The prototype is built into a miniature house model with the Arduino Uno, 9V battery supply, and wiring housed in the adjacent enclosure.'
        },
        {
          heading: '2. Problem Statement',
          body: 'Basic residential and model security setups need an immediate, low-cost local motion alert without depending on cloud services or complex remote infrastructure. Detecting movement directly at an entry point and sounding an audible buzzer provides simple on-site intrusion awareness.'
        },
        {
          heading: '3. Hardware Components',
          hasTable: true
        },
        {
          heading: '4. Working Principle',
          body: '1. The PIR sensor monitors the front area of the miniature house for infrared motion changes. 2. The Arduino Uno receives and processes the sensor signal. 3. When motion is detected, the Arduino Uno activates the buzzer to generate an audible alert. 4. A physical push button / switch is mounted on the side of the enclosure wired into the assembly (source code is not included in the workspace to confirm whether it acts as an inline power switch or an Arduino input).'
        },
        {
          heading: '5. System Architecture',
          body: 'As depicted in the circuit block diagram on top of the prototype enclosure, the hardware architecture follows a direct three-stage signal path: PIR Sensor → Arduino Uno → Buzzer, supplied by an onboard 9V battery power source. GSM, GPS, mobile notifications, and cloud monitoring are not implemented.'
        },
        {
          heading: '6. Applications',
          body: 'Suitable for miniature residential security demonstrations, basic entry-point intrusion alert prototypes, and introductory Arduino and sensor-interfacing coursework.'
        }
      ],
      technologies: [
        'Arduino Uno',
        'PIR Motion Sensor',
        'Buzzer',
        'Push Button',
        'Battery / Power Supply',
        'Connecting Wires'
      ],
      githubUrl: 'https://github.com/anushkaaa196'
    },
    'spotify-deck': {
      category: 'Hardware & IoT Project · Raspberry Pi 3B',
      title: 'Spotify Deck – Raspberry Pi Voice Assistant',
      description:
        'Spotify Deck is a Raspberry Pi 3B-based voice assistant that supports music playback, answers basic questions and displays weather information through an OLED display.',
      gallery: [
        {
          src: 'assets/projects/spotify-deck/screenshots/spotify-hardware-setup.jpg',
          alt: 'Raspberry Pi 3B hardware integration with GPIO wiring, push button, status LED, and OLED display',
          label: 'Hardware Setup',
          caption: 'Raspberry Pi Hardware Integration',
          tag: 'Featured Hardware',
          featured: true
        },
        {
          src: 'assets/projects/spotify-deck/screenshots/spotify-listening-mode.jpg',
          alt: 'Spotify Deck OLED display showing MIC ACTIVE Listening mode with illuminated push button indicator',
          label: 'Listening Interface',
          caption: 'Voice Assistant – Listening Mode',
          tag: 'Voice Capture',
          featured: false
        },
        {
          src: 'assets/projects/spotify-deck/screenshots/spotify-weather-response.jpg',
          alt: 'Spotify Deck OLED display showing hourly weather forecast response while speaking',
          label: 'Weather Output',
          caption: 'Weather Information Response',
          tag: 'OLED Output',
          featured: false
        }
      ],
      implementedFeatures: [
        'Voice-controlled music playback.',
        'Answers basic questions.',
        'Retrieves and displays weather information.',
        'OLED display for status and responses.',
        'Physical button-based interaction.'
      ],
      howItWorks: [
        {
          step: '01 · Voice Input',
          title: 'Physical Trigger & Audio Capture',
          desc: 'Pressing the physical button activates microphone capture and switches the OLED indicator to Listening mode.'
        },
        {
          step: '02 · Processing',
          title: 'Python Voice Recognition',
          desc: 'Voice recognition in Python interprets the spoken request to determine whether it is a music command, weather query, or basic question.'
        },
        {
          step: '03 · Response Generation',
          title: 'VLC, Spotify & Query Handling',
          desc: 'Music requests trigger playback through VLC and Spotify integration, while weather and general queries retrieve the corresponding answer.'
        },
        {
          step: '04 · OLED Output',
          title: 'Status & Response Display',
          desc: 'The onboard OLED display shows live operational states (Now Playing, Listening, Speaking) alongside concise weather or response text.'
        }
      ],
      technologies: [
        'Raspberry Pi 3B',
        'Python',
        'VLC',
        'OLED Display',
        'Voice Recognition',
        'Spotify Integration'
      ]
    },
    'gesture-car': {
      category: 'Research & Development / Robotics & Embedded Systems',
      title: 'Hand Gesture-Controlled Robotic Car Using Accelerometer-Based Wireless Command Transmission',
      authors: 'Anushka Raj, Khushi, Mamta Chauhan, Mayank Deep Khare',
      institution: 'Noida Institute of Engineering and Technology, Greater Noida',
      submissionStatus: 'Conference Submission – Decision Pending',
      submissionMeta: 'Submitted via Microsoft CMT · Track I – Robotics Science and Engineering',
      description:
        'A low-cost wireless hand-gesture-controlled robotic car using an ADXL335 tri-axis accelerometer, Arduino UNO (ATmega328P), HT12E/HT12D encoder–decoder pair, 433 MHz ASK RF link, L298 motor driver, and two 150 RPM DC gear motors.',
      gestureMapping: [
        { icon: '↑', gesture: 'Forward Tilt', code: '1001 · Pitch +', motion: 'Vehicle moves forward (both motors forward)' },
        { icon: '↓', gesture: 'Backward Tilt', code: '1010 · Pitch −', motion: 'Vehicle moves backward (both motors reverse)' },
        { icon: '←', gesture: 'Left Tilt', code: '1100 · Roll −', motion: 'Vehicle turns left (right motor forward, left stopped)' },
        { icon: '→', gesture: 'Right Tilt', code: '0110 · Roll +', motion: 'Vehicle turns right (left motor forward, right stopped)' },
        { icon: '●', gesture: 'Neutral Position', code: '0000 · Level', motion: 'Vehicle stops (both motors off)' }
      ],
      gallery: [
        {
          src: 'assets/projects/gesture-car/figures/fig6-experimental-prototype.jpg',
          alt: 'Fig. 6: Assembled experimental prototype of the gesture-controlled robotic car and wearable hand transmitter',
          label: 'Fig. 6 · Prototype',
          caption: 'Assembled experimental prototype of the gesture-controlled robotic car.',
          tag: 'Hardware Prototype',
          featured: true
        },
        {
          src: 'assets/projects/gesture-car/figures/fig1-system-architecture.png',
          alt: 'Fig. 1: Overall system architecture showing transmitter and receiver wireless chain',
          label: 'Fig. 1 · Architecture',
          caption: 'Overall system architecture showing the transmitter (ADXL335, Arduino UNO, HT12E, RF Tx) and receiver (RF Rx, HT12D, motor driver) chain.',
          tag: 'System Architecture',
          featured: false
        },
        {
          src: 'assets/projects/gesture-car/figures/fig2-circuit-diagrams.png',
          alt: 'Fig. 2: Transmitter unit and receiver unit circuit schematics',
          label: 'Fig. 2 · Circuits',
          caption: 'Transmitter and receiver circuit architecture: (a) wearable transmitter unit; (b) vehicle receiver unit.',
          tag: 'Circuit Diagram',
          featured: false
        },
        {
          src: 'assets/projects/gesture-car/figures/fig3-classification-flow.png',
          alt: 'Fig. 3: Hand-gesture classification and control-command generation flow',
          label: 'Fig. 3 · Classification',
          caption: 'Hand-gesture classification and control-command generation flow.',
          tag: 'Classification Flow',
          featured: false
        },
        {
          src: 'assets/projects/gesture-car/figures/fig4-hand-gestures.png',
          alt: 'Fig. 4: Five hand postures for Forward, Backward, Left, Right, and Stop',
          label: 'Fig. 4 · Gestures',
          caption: 'Hand gestures used for controlling the robotic vehicle: (a) Forward, (b) Backward, (c) Left, (d) Right, and (e) Stop.',
          tag: 'Gesture Vocabulary',
          featured: false
        },
        {
          src: 'assets/projects/gesture-car/figures/fig5-working-flowchart.png',
          alt: 'Fig. 5: End-to-end working methodology flowchart of the gesture-controlled car',
          label: 'Fig. 5 · Methodology',
          caption: 'Working methodology flowchart of the gesture-controlled car.',
          tag: 'Methodology Flowchart',
          featured: false
        }
      ],
      hardwareTable: [
        { component: 'Arduino UNO (ATmega328P)', role: 'Reads ADXL335 analog outputs (A0–A2), classifies gestures, and drives HT12E data inputs.' },
        { component: 'ADXL335 Tri-axis Accelerometer', role: '±3 g analog tilt sensor worn on the operator’s hand, converting tilt along X, Y, and Z axes into analog voltages.' },
        { component: 'HT12E Encoder', role: 'Serializes an 8-bit address and 4-bit gesture data word for RF transmission.' },
        { component: '433 MHz ASK RF Tx / Rx Pair', role: 'Provides ASK-modulated wireless communication between wearable transmitter and robotic vehicle.' },
        { component: 'HT12D Decoder', role: 'Validates three consecutive address-matched frames (VT pin) and recovers the 4-bit parallel command.' },
        { component: 'L298 Motor Driver', role: 'Dual H-bridge driver supplying current to the DC gear motors from decoded logic inputs (IN1–IN4).' },
        { component: 'Two 150 RPM DC Gear Motors', role: 'Provide traction and differential steering torque to the vehicle wheels.' }
      ],
      researchSections: [
        {
          heading: '1. Research Abstract',
          body: 'This paper presents the design and implementation of a low-cost, wireless, hand-gesture-controlled robotic car intended to replace manual joystick or button-based navigation. A tri-axis accelerometer (ADXL335) worn on the operator’s hand converts hand tilt into analog voltage variations along X, Y, and Z axes. An Arduino UNO (ATmega328P) classifies these signals into five discrete commands (Forward, Backward, Left, Right, Stop), serialized via HT12E over a 433 MHz ASK RF link to an HT12D decoder and L298 dual H-bridge motor driver actuating two DC gear motors.'
        },
        {
          heading: '2. Problem Statement',
          body: 'Conventional wired or line-of-sight remotes require manual button/joystick operation and visual attention on a controller—limiting operators in hazardous scenarios (chemical handling, explosive-ordnance disposal, infectious-disease care) and posing barriers for physically impaired users. Existing low-cost accelerometer designs also often lack a clearly documented classification threshold scheme and repeatable evaluation framework for accuracy, RF range, and latency.'
        },
        {
          heading: '3. Proposed System Architecture',
          body: 'The architecture is partitioned into a wearable transmitter unit (ADXL335 → Arduino UNO → HT12E → 433 MHz RF Tx) and a vehicle-mounted receiver unit (433 MHz RF Rx → HT12D → L298 motor driver → two 150 RPM DC gear motors). Eliminating camera hardware keeps component count, compute demand, and power usage low.'
        },
        {
          heading: '4. Hardware Components and Their Functions',
          hasTable: true
        },
        {
          heading: '5. Gesture Classification Methodology',
          body: 'At start-up calibration, the operator holds the wearable unit level to sample resting baseline values (x₀, y₀, z₀). During operation, Arduino UNO polls analog channels A0–A2 via its 10-bit ADC, applies a moving-average filter to suppress jitter, and computes deviations Δx = x − x₀, Δy = y − y₀, Δz = z − z₀. If max(|Δx|, |Δy|, |Δz|) is below empirical threshold T, the command is Stop; otherwise, the dominant axis and sign select Forward (Δy > 0), Backward (Δy < 0), Left (Δx < 0), or Right (Δx > 0).'
        },
        {
          heading: '6. Wireless Communication Process',
          body: 'The Arduino outputs the 4-bit gesture code to the HT12E encoder, which builds a 12-bit serial frame (8 address bits for pair matching and interference rejection + 4 data bits). The frame modulates a 433 MHz carrier via amplitude-shift keying (ASK). On the receiver, the HT12D requires three consecutive address-matched frames before asserting valid transmission (VT) and latching outputs D8–D11.'
        },
        {
          heading: '7. Motor Control Mechanism',
          body: 'Decoded outputs D8–D11 drive inputs IN1–IN4 of the L298 dual H-bridge motor driver, switching motor polarity and current to the two 150 RPM DC gear motors: both forward (Forward), both reverse (Backward), differential single-motor drive (Left and Right), or both off (Stop).'
        },
        {
          heading: '8. Applications',
          body: 'Intended for assistive mobility aids for physically constrained users, teleoperated inspection in hazardous industrial or chemical settings, explosive-ordnance disposal support, remote patient-adjacent tasks in infectious-disease care, and low-cost robotics education.'
        },
        {
          heading: '9. Limitations and Future Scope',
          body: 'Current limitations include the absence of onboard obstacle sensing (the vehicle does not autonomously stop before obstacles), a fixed five-gesture vocabulary, no operator feedback channel, and ASK RF susceptibility to interference. Planned future work includes ultrasonic obstacle avoidance, a joystick fallback mode, migrating to a digital transceiver (e.g., nRF24L01), and IMU fusion to expand the gesture set.'
        },
        {
          heading: '10. Conference Submission Status & Evaluation Notice',
          body: 'Submitted to a conference through Microsoft CMT under Track I – Robotics Science and Engineering (Status: Conference Submission – Decision Pending; not yet accepted or peer-reviewed). Qualitative bench testing confirmed expected directional responses across all five commands, while structured quantitative evaluation (gesture-recognition accuracy, RF range, response latency, and trial counts) is currently in progress—no measured quantitative metrics are claimed yet.'
        }
      ],
      technologies: [
        'Arduino UNO (ATmega328P)',
        'ADXL335 Tri-axis Accelerometer',
        'HT12E Encoder',
        'HT12D Decoder',
        '433 MHz ASK RF Transmitter & Receiver',
        'L298 Motor Driver',
        'Two 150 RPM DC Gear Motors'
      ]
    }
  };

  // =========================================================================
  // DOM REFERENCES
  // =========================================================================
  const siteHeader = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const desktopNavLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const backToTopBtn = document.getElementById('back-to-top');
  const footerYearEl = document.getElementById('footer-year');

  const projectModal = document.getElementById('project-modal');
  const projectModalDialog = document.getElementById('project-modal-dialog');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close');

  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxCloseBtn = document.getElementById('lightbox-close');
  const lightboxPrevBtn = document.getElementById('lightbox-prev');
  const lightboxNextBtn = document.getElementById('lightbox-next');

  const resumeStatusNote = document.getElementById('resume-status-note');
  const resumeTriggers = document.querySelectorAll('[data-resume-trigger]');

  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  let lastFocusedElement = null;
  let activeGalleryItems = [];
  let activeLightboxIndex = 0;
  let lastGalleryTrigger = null;

  // =========================================================================
  // FOOTER YEAR
  // =========================================================================
  if (footerYearEl) {
    footerYearEl.textContent = String(new Date().getFullYear());
  }

  // =========================================================================
  // NAVIGATION: STICKY STATE, MOBILE DRAWER & ACTIVE SECTION HIGHLIGHT
  // =========================================================================
  function setActiveNav(sectionId) {
    const updateList = (links) => {
      links.forEach((link) => {
        const isMatch = link.dataset.section === sectionId;
        link.classList.toggle('is-active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };
    updateList(desktopNavLinks);
    updateList(mobileNavLinks);
  }

  function closeMobileMenu() {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('hidden', '');
  }

  function toggleMobileMenu() {
    if (!navToggle || !mobileMenu) return;
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isExpanded));
    if (isExpanded) {
      mobileMenu.setAttribute('hidden', '');
    } else {
      mobileMenu.removeAttribute('hidden');
    }
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) {
      closeMobileMenu();
    }
  });

  function handleScroll() {
    const scrollY = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollY > 420);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
      });
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // =========================================================================
  // SCROLL REVEAL ANIMATIONS
  // =========================================================================
  const revealItems = document.querySelectorAll('.reveal');

  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // =========================================================================
  // SUBTLE MAGNETIC BUTTON INTERACTION & 3D CARD TILT
  // =========================================================================
  function initPointerMicroInteractions() {
    if (prefersReducedMotion.matches || !hasFinePointer.matches) return;

    const magneticEls = document.querySelectorAll('[data-magnetic]');
    magneticEls.forEach((el) => {
      el.addEventListener('mousemove', (event) => {
        const rect = el.getBoundingClientRect();
        const offsetX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const offsetY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        const maxShift = 5;
        el.style.transform = `translate3d(${(offsetX * maxShift).toFixed(2)}px, ${(offsetY * maxShift).toFixed(2)}px, 0)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });

    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 4.5;
        const rotateX = (0.5 - y) * 4.5;
        card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  initPointerMicroInteractions();

  // =========================================================================
  // VERIFY RESUME PDF EXISTS BEFORE SHOWING DOWNLOAD LINKS
  // =========================================================================
  async function verifyResumePdf() {
    if (window.location.protocol === 'file:') {
      if (resumeStatusNote) {
        resumeStatusNote.textContent = 'Ready for download: Anushka_Raj_Resume.pdf';
      }
      return;
    }

    try {
      const response = await fetch('assets/resume.pdf', { method: 'HEAD' });
      if (response.ok) {
        resumeTriggers.forEach((link) => {
          link.hidden = false;
        });
        if (resumeStatusNote) {
          resumeStatusNote.textContent = 'Verified PDF ready · Anushka_Raj_Resume.pdf';
        }
      } else {
        resumeTriggers.forEach((link) => {
          link.hidden = true;
        });
        if (resumeStatusNote) {
          resumeStatusNote.textContent = 'Resume PDF (assets/resume.pdf) could not be found.';
        }
      }
    } catch (_error) {
      if (resumeStatusNote) {
        resumeStatusNote.textContent = 'Ready for download: Anushka_Raj_Resume.pdf';
      }
    }
  }

  verifyResumePdf();

  // =========================================================================
  // MODAL HELPERS & INTERACTIVE PROJECT DETAIL MODAL
  // =========================================================================
  function openModal(backdrop, focusTarget) {
    if (!backdrop) return;
    lastFocusedElement = document.activeElement;
    backdrop.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    if (focusTarget) focusTarget.focus();
  }

  function closeModal(backdrop) {
    if (!backdrop || backdrop.hasAttribute('hidden')) return;
    backdrop.setAttribute('hidden', '');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function renderGalleryCard(item, index, isFeatured) {
    const cardClass = isFeatured ? 'gallery-card gallery-card--featured' : 'gallery-card gallery-card--sub';
    const badgeLabel = item.sampleTag || item.tag || '';
    const badgeMarkup = badgeLabel
      ? `<span class="gallery-sample-tag">${badgeLabel}</span>`
      : '';
    return `
      <button
        type="button"
        class="${cardClass}"
        data-lightbox-index="${index}"
        aria-label="Inspect ${item.label}: ${item.caption}"
      >
        <div class="gallery-thumb-wrap">
          <img src="${item.src}" alt="${item.alt}" class="gallery-thumb-img" loading="lazy" />
          <span class="gallery-expand-pill" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 3 21 3 21 9"></polyline>
              <polyline points="9 21 3 21 3 15"></polyline>
              <line x1="21" y1="3" x2="14" y2="10"></line>
              <line x1="3" y1="21" x2="10" y2="14"></line>
            </svg>
            Expand
          </span>
        </div>
        <div class="gallery-caption-box">
          <div class="gallery-module-row">
            <span class="gallery-module-label">${item.label}</span>
            ${badgeMarkup}
          </div>
          <span class="gallery-caption-text">${item.caption}</span>
        </div>
      </button>
    `;
  }

  function updateLightboxSlide(index) {
    if (!activeGalleryItems.length || !lightboxImg) return;
    const total = activeGalleryItems.length;
    activeLightboxIndex = ((index % total) + total) % total;
    const current = activeGalleryItems[activeLightboxIndex];

    lightboxImg.src = current.src;
    lightboxImg.alt = current.alt;
    if (lightboxTitle) lightboxTitle.textContent = current.label;
    if (lightboxCounter) lightboxCounter.textContent = `${activeLightboxIndex + 1} / ${total}`;
    if (lightboxCaption) {
      lightboxCaption.textContent = current.sampleTag
        ? `${current.caption} (${current.sampleTag} — sample demonstration-session output)`
        : current.caption;
    }
  }

  function openLightbox(items, startIndex, triggerEl) {
    if (!lightbox || !items.length) return;
    activeGalleryItems = items;
    lastGalleryTrigger = triggerEl || document.activeElement;
    updateLightboxSlide(startIndex);
    lightbox.removeAttribute('hidden');
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hasAttribute('hidden')) return;
    lightbox.setAttribute('hidden', '');
    if (lastGalleryTrigger && typeof lastGalleryTrigger.focus === 'function') {
      lastGalleryTrigger.focus();
    }
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
  }
  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener('click', () => updateLightboxSlide(activeLightboxIndex - 1));
  }
  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener('click', () => updateLightboxSlide(activeLightboxIndex + 1));
  }
  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox || event.target.classList.contains('lightbox-stage')) {
        closeLightbox();
      }
    });
  }

  function buildProjectModalMarkup(project) {
    const techItems = project.technologies
      .map((tech) => `<li class="tech-tag">${tech}</li>`)
      .join('');

    const hasGallery = Array.isArray(project.gallery) && project.gallery.length > 0;

    if (hasGallery) {
      const featuredItem = project.gallery[0];
      const secondaryItems = project.gallery.slice(1);
      const isResearchModal = Array.isArray(project.researchSections);

      const sampleBanner = project.sampleNotice
        ? `<div class="sample-output-banner" role="note">
            <span class="sample-output-dot" aria-hidden="true"></span>
            <span>${project.sampleNotice}</span>
          </div>`
        : '';

      const researchMetaBlock = isResearchModal
        ? `<div class="research-meta-card">
            <span class="research-status-pill">${project.submissionStatus}</span>
            <div class="research-meta-row">
              <span><strong>Authors:</strong> ${project.authors}</span>
              <span><strong>Institution:</strong> ${project.institution}</span>
            </div>
            <div class="research-meta-row">
              <span><strong>Submission:</strong> ${project.submissionMeta}</span>
            </div>
          </div>`
        : '';

      const gestureMappingBlock = Array.isArray(project.gestureMapping)
        ? `<section class="inside-app-section" aria-labelledby="gesture-map-title">
            <h4 class="inside-app-heading" id="gesture-map-title">Gesture Mapping</h4>
            <div class="gesture-mapping-grid">
              ${project.gestureMapping
                .map(
                  (g) => `
                    <div class="gesture-map-card">
                      <span class="gesture-arrow-icon" aria-hidden="true">${g.icon}</span>
                      <span class="gesture-map-title">${g.gesture}</span>
                      <span class="gesture-map-code">${g.code}</span>
                      <span class="gesture-map-action">${g.motion}</span>
                    </div>
                  `
                )
                .join('')}
            </div>
          </section>`
        : '';

      const featuresBlock = Array.isArray(project.implementedFeatures)
        ? `<section class="inside-app-section" aria-labelledby="implemented-features-title">
            <h4 class="inside-app-heading" id="implemented-features-title">Implemented Features</h4>
            <ul class="features-list">
              ${project.implementedFeatures.map((item) => `<li>${item}</li>`).join('')}
            </ul>
          </section>`
        : '';

      const howItWorksBlock = Array.isArray(project.howItWorks)
        ? `<section class="inside-app-section" aria-labelledby="how-it-works-title">
            <h4 class="inside-app-heading" id="how-it-works-title">How It Works</h4>
            <div class="how-it-works-grid">
              ${project.howItWorks
                .map(
                  (s) => `
                    <div class="workflow-step">
                      <span class="workflow-step-num">${s.step}</span>
                      <span class="workflow-step-title">${s.title}</span>
                      <p class="workflow-step-desc">${s.desc}</p>
                    </div>
                  `
                )
                .join('')}
            </div>
          </section>`
        : '';

      const insideAppCards = Array.isArray(project.insideApp)
        ? `<section class="inside-app-section" aria-labelledby="inside-app-title">
            <h4 class="inside-app-heading" id="inside-app-title">Inside the Application</h4>
            <div class="inside-app-grid">
              ${project.insideApp
                .map(
                  (entry) => `
                    <div class="inside-app-item">
                      <span class="inside-app-title">${entry.title}</span>
                      <p class="inside-app-desc">${entry.desc}</p>
                    </div>
                  `
                )
                .join('')}
            </div>
          </section>`
        : '';

      const hardwareTableMarkup = Array.isArray(project.hardwareTable)
        ? `<div class="hardware-table-wrap">
            <table class="hardware-table">
              <thead>
                <tr><th>Component</th><th>Function</th></tr>
              </thead>
              <tbody>
                ${project.hardwareTable
                  .map((row) => `<tr><td>${row.component}</td><td>${row.role}</td></tr>`)
                  .join('')}
              </tbody>
            </table>
          </div>`
        : '';

      const detailSectionsBlock = Array.isArray(project.detailSections)
        ? `${project.note ? `<p class="project-note">${project.note}</p>` : ''}
          <div class="research-sections-list">
            ${project.detailSections
              .map(
                (sec) => `
                  <article class="research-section-card">
                    <h4 class="research-section-title">${sec.heading}</h4>
                    ${sec.body ? `<p class="research-section-text">${sec.body}</p>` : ''}
                    ${sec.hasTable ? hardwareTableMarkup : ''}
                  </article>
                `
              )
              .join('')}
          </div>`
        : '';

      const researchSectionsBlock = isResearchModal
        ? `<div class="research-sections-list">
            ${project.researchSections
              .map(
                (sec) => `
                  <article class="research-section-card">
                    <h4 class="research-section-title">${sec.heading}</h4>
                    ${sec.body ? `<p class="research-section-text">${sec.body}</p>` : ''}
                    ${sec.hasTable ? hardwareTableMarkup : ''}
                  </article>
                `
              )
              .join('')}
          </div>
          <div class="pdf-preview-box" role="note">
            <h4 class="pdf-preview-title">Research Manuscript PDF Preview</h4>
            <p class="pdf-preview-note">
              The manuscript is currently available privately as a DOCX file. An embedded PDF preview and PDF download button will be added once the PDF version is provided.
            </p>
          </div>`
        : '';

      const githubAction = project.githubUrl
        ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <span>${isResearchModal ? 'View Repository on GitHub' : 'View GitHub Profile'}</span>
          </a>`
        : '';

      const galleryGridClass = secondaryItems.length === 1 ? 'gallery-grid gallery-grid--single' : 'gallery-grid';

      return `
        <span class="section-eyebrow">${project.category}</span>
        <h3 class="modal-title" id="modal-project-title">${project.title}</h3>
        <p class="modal-desc">${project.description}</p>

        ${researchMetaBlock}
        ${sampleBanner}

        <div class="demo-gallery" aria-label="Project visual gallery">
          ${renderGalleryCard(featuredItem, 0, true)}
          <div class="${galleryGridClass}">
            ${secondaryItems.map((item, idx) => renderGalleryCard(item, idx + 1, false)).join('')}
          </div>
        </div>

        ${gestureMappingBlock}
        ${featuresBlock}
        ${howItWorksBlock}
        ${insideAppCards}
        ${detailSectionsBlock}
        ${researchSectionsBlock}

        <ul class="project-tech-list" aria-label="Technologies">${techItems}</ul>
        <div class="modal-actions">
          ${githubAction}
          <button type="button" class="btn btn-glass" data-close-project-modal>Close Preview</button>
        </div>
      `;
    }

    const highlightItems = project.highlights
      .map((item) => `<li>${item}</li>`)
      .join('');

    const noteBlock = project.note
      ? `<p class="project-note">${project.note}</p>`
      : '';

    return `
      <span class="section-eyebrow">${project.category}</span>
      <h3 class="modal-title" id="modal-project-title">${project.title}</h3>
      <img src="${project.image}" alt="${project.imageAlt}" class="modal-preview-img" />
      <p class="modal-desc">${project.description}</p>
      ${noteBlock}
      <ul class="modal-highlights">${highlightItems}</ul>
      <ul class="project-tech-list" aria-label="Technologies">${techItems}</ul>
      <div class="modal-actions">
        <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <span>View GitHub Profile</span>
        </a>
        <button type="button" class="btn btn-glass" data-close-project-modal>Close Preview</button>
      </div>
    `;
  }

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-open-project');
      const project = PROJECTS_DATA[projectId];
      if (!project || !modalBody || !projectModal) return;

      if (projectModalDialog) {
        projectModalDialog.classList.toggle(
          'modal-dialog--gallery',
          Array.isArray(project.gallery) && project.gallery.length > 0
        );
      }

      modalBody.innerHTML = buildProjectModalMarkup(project);
      const inlineClose = modalBody.querySelector('[data-close-project-modal]');
      if (inlineClose) {
        inlineClose.addEventListener('click', () => closeModal(projectModal));
      }

      if (Array.isArray(project.gallery)) {
        modalBody.querySelectorAll('[data-lightbox-index]').forEach((cardBtn) => {
          cardBtn.addEventListener('click', () => {
            const idx = Number(cardBtn.getAttribute('data-lightbox-index'));
            openLightbox(project.gallery, idx, cardBtn);
          });
        });
      }

      openModal(projectModal, modalCloseBtn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => closeModal(projectModal));
  }
  if (projectModal) {
    projectModal.addEventListener('click', (event) => {
      if (event.target === projectModal) closeModal(projectModal);
    });
  }

  document.addEventListener('keydown', (event) => {
    const isLightboxOpen = lightbox && !lightbox.hasAttribute('hidden');
    if (isLightboxOpen) {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        updateLightboxSlide(activeLightboxIndex - 1);
      } else if (event.key === 'ArrowRight') {
        updateLightboxSlide(activeLightboxIndex + 1);
      }
      return;
    }

    if (event.key === 'Escape') {
      closeModal(projectModal);
      closeMobileMenu();
    }
  });

  // =========================================================================
  // CONTACT FORM VALIDATION & HONEST STATIC-SITE SUBMISSION FEEDBACK
  // =========================================================================
  if (contactForm) {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');

    const validators = {
      name: (val) => (val.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'),
      email: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
          ? ''
          : 'Please enter a valid email address.',
      subject: (val) => (val.trim().length >= 3 ? '' : 'Please enter a short subject (at least 3 characters).'),
      message: (val) =>
        val.trim().length >= 10 ? '' : 'Please write a message of at least 10 characters.'
    };

    function validateField(input, key) {
      const errorEl = document.getElementById(`error-${key}`);
      const errorMsg = validators[key](input.value);
      input.classList.toggle('is-invalid', Boolean(errorMsg));
      if (errorEl) errorEl.textContent = errorMsg;
      return !errorMsg;
    }

    const fieldPairs = [
      [nameInput, 'name'],
      [emailInput, 'email'],
      [subjectInput, 'subject'],
      [messageInput, 'message']
    ];

    fieldPairs.forEach(([input, key]) => {
      if (!input) return;
      input.addEventListener('blur', () => validateField(input, key));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          validateField(input, key);
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      let allValid = true;
      fieldPairs.forEach(([input, key]) => {
        if (input && !validateField(input, key)) {
          allValid = false;
        }
      });

      if (!formFeedback) return;
      formFeedback.hidden = false;

      if (!allValid) {
        formFeedback.className = 'form-feedback is-error';
        formFeedback.textContent = 'Please fix the highlighted fields above before continuing.';
        const firstInvalid = contactForm.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const safeName = nameInput.value.trim();
      const safeEmail = emailInput.value.trim();
      const safeSubject = subjectInput.value.trim();
      const safeMessage = messageInput.value.trim();

      const mailtoSubject = encodeURIComponent(safeSubject);
      const mailtoBody = encodeURIComponent(
        `Hi Anushka,\n\n${safeMessage}\n\nFrom: ${safeName} (${safeEmail})`
      );
      const mailtoHref = `mailto:56anushkaa@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

      formFeedback.className = 'form-feedback is-success';
      formFeedback.innerHTML = `
        <p><strong>Message validated!</strong> Since this static portfolio has no backend mail server configured, your message has not been sent automatically.</p>
        <a href="${mailtoHref}" class="form-mailto-btn">Open Draft in Email App ↗</a>
      `;

      contactForm.reset();
    });
  }
})();
