/* Portfolio interactions. Brand colors live in style.css :root. */
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const brand = getComputedStyle(document.documentElement).getPropertyValue('--brand').trim();
  const features = [
    {label:'DEVELOPMENT',title:'Web Development',description:'Building responsive interfaces and server-side applications that connect clean design with reliable data.',tags:['HTML / CSS / JS','Node.js','PHP']},
    {label:'CONNECTED DEVICES',title:'IoT Engineering',description:'Connecting ESP32 devices, sensors and server-side systems to monitor real-world conditions and transport telemetry.',tags:['ESP32','MQTT / HTTP / WS','Sensors']},
    {label:'INFRASTRUCTURE',title:'Network & Systems',description:'Exploring Linux services, network connectivity and communication performance through practical testing and analysis.',tags:['Linux','Wireshark','TCP/IP']}
  ];
  const projects = {
    plts:{
      "category": "WEB / IOT · 2026 · COMMUNITY SERVICE",
      "title": "PLTS Monitoring Dashboard — SMP Negeri 282 Jakarta Utara",
      "description": "Developed a web-based monitoring dashboard that displays real-time and historical solar power plant (PLTS) data through interactive, informative visualizations, accessible to system operators and school staff. The interface presents energy production, current power, voltage, current, panel temperature and estimated revenue, with desktop and mobile views.",
      "tags": [
        "Web Development",
        "IoT Monitoring",
        "Data Visualization",
        "Responsive UI",
        "Solar Energy"
      ],
      "gallery": [
        {
          "src": "assets/projects/plts-monitoring/dashboard-desktop.webp",
          "thumb": "assets/projects/plts-monitoring/dashboard-desktop-thumb.webp",
          "caption": "Desktop dashboard showing solar energy production, power, panel temperature and estimated revenue."
        },
        {
          "src": "assets/projects/plts-monitoring/dashboard-mobile.webp",
          "thumb": "assets/projects/plts-monitoring/dashboard-mobile-thumb.webp",
          "caption": "Mobile dashboard showing the PLTS location and energy readings."
        },
        {
          "src": "assets/projects/plts-monitoring/login-desktop.webp",
          "thumb": "assets/projects/plts-monitoring/login-desktop-thumb.webp",
          "caption": "Desktop login page."
        },
        {
          "src": "assets/projects/plts-monitoring/login-mobile.webp",
          "thumb": "assets/projects/plts-monitoring/login-mobile-thumb.webp",
          "caption": "Mobile login page."
        },
        {
          "src": "assets/projects/plts-monitoring/equipment.webp",
          "thumb": "assets/projects/plts-monitoring/equipment-thumb.webp",
          "caption": "On-site solar power equipment and electrical monitoring installation."
        },
        {
          "src": "assets/projects/plts-monitoring/site-visit.webp",
          "thumb": "assets/projects/plts-monitoring/site-visit-thumb.webp",
          "caption": "Field documentation at SMP Negeri 282 Jakarta."
        },
        {
          "src": "assets/projects/plts-monitoring/presentation.webp",
          "thumb": "assets/projects/plts-monitoring/presentation-thumb.webp",
          "caption": "Project presentation and demonstration at the school."
        },
        {
          "src": "assets/projects/plts-monitoring/team.webp",
          "thumb": "assets/projects/plts-monitoring/team-thumb.webp",
          "caption": "Group documentation of the community service project."
        }
      ],
      "url": "https://plts-smpn-282-jakarta.vercel.app/",
      "linkNote": "Login may be required.",
      "note": "Actual project screenshots and on-site documentation. Sensitive information on the presentation board and QR code has been covered in the portfolio copy."
    },
    selaluSehat:{
      "category": "WEB / AI · 2026 · DIGITAL HEALTH",
      "title": "Selalu Sehat",
      "description": "Selalu Sehat is an AI-powered digital health ecosystem designed for Indonesian communities. The platform brings together trusted health information and multiple service modules in one accessible experience, including public-health mapping, herbal knowledge, genomics support, disability-oriented assistance and AI consultation. It was created to help users access reliable information from trusted sources more easily while promoting inclusive and progressive healthcare services.",
      "tags": [
        "Web Development",
        "UI / UX",
        "Artificial Intelligence",
        "Health Information",
        "Responsive Website"
      ],
      "gallery": [
        {
          "src": "assets/projects/selalu-sehat/logo.webp",
          "thumb": "assets/projects/selalu-sehat/logo-thumb.webp",
          "caption": "Selalu Sehat visual identity used across the platform."
        },
        {
          "src": "assets/projects/selalu-sehat/hero.webp",
          "thumb": "assets/projects/selalu-sehat/hero-thumb.webp",
          "caption": "Landing page hero section featuring HerbalSainsID and the main navigation interface."
        },
        {
          "src": "assets/projects/selalu-sehat/services.webp",
          "thumb": "assets/projects/selalu-sehat/services-thumb.webp",
          "caption": "Service overview section presenting GenomID, HerbalSainsID, BeMyEye and SimDoc AI."
        },
        {
          "src": "assets/projects/selalu-sehat/why-choose-us.webp",
          "thumb": "assets/projects/selalu-sehat/why-choose-us-thumb.webp",
          "caption": "Why Choose Us section with key value propositions and platform statistics."
        },
        {
          "src": "assets/projects/selalu-sehat/health-map.webp",
          "thumb": "assets/projects/selalu-sehat/health-map-thumb.webp",
          "caption": "HealthMap interface showing location-based disease monitoring for several Indonesian cities."
        }
      ],
      "url": "https://selalu-sehat.vercel.app/",
      "note": "Actual screenshots from the live Selalu Sehat website."
    },
    wangkas:{
      "category": "WEB APPLICATION / SCHOOL FINANCE",
      "title": "Pendataan Wangkas",
      "description": "Wangkas is a cash contribution management application built with Laravel 11 and Livewire 3. It is designed for weekly cash payments in schools or individual classes. The application includes student, class and department management, weekly payment tracking, transaction records, and visual summaries of payment activity.",
      "tags": [
        "Laravel 11",
        "Livewire 3",
        "PHP",
        "Web Application",
        "Data Visualization"
      ],
      "gallery": [
        {
          "src": "assets/projects/wangkas/dashboard.webp",
          "thumb": "assets/projects/wangkas/dashboard-thumb.webp",
          "caption": "Dashboard showing student and class totals, transaction charts and student distribution."
        },
        {
          "src": "assets/projects/wangkas/weekly-cash.webp",
          "thumb": "assets/projects/wangkas/weekly-cash-thumb.webp",
          "caption": "Weekly cash payment overview, unpaid-payment list and transaction management. Personal identifiers are covered."
        },
        {
          "src": "assets/projects/wangkas/login.webp",
          "thumb": "assets/projects/wangkas/login-thumb.webp",
          "caption": "Login interface for the cash management application."
        }
      ],
      "url": "https://github.com/raflisptra/Wangkas-Main",
      "linkLabel": "GitHub repository ↗",
      "linkNote": "Source code on GitHub",
      "note": "Actual application screenshots. Names, identifiers and login email are covered in the portfolio copies for privacy."
    },
    smartLighting:{
      "category": "EMBEDDED SYSTEMS / SMART LIGHTING",
      "title": "Smart Room Lighting — Arduino, LDR & PIR",
      "description": "An Arduino Uno-based room lighting automation prototype designed to improve energy efficiency and user convenience. An LDR senses ambient light, while a PIR sensor detects motion. The microcontroller processes both inputs and drives a relay to switch the lamp. An I2C LCD displays sensor readings and system status. The project includes hardware design, automatic and manual control logic, and firmware implementation. In the reported automatic-mode tests, the lamp switched on only when the room was dark and motion was detected. The design aims to reduce unnecessary electricity use.",
      "tags": [
        "Arduino Uno",
        "LDR Sensor",
        "PIR Sensor",
        "Relay Module",
        "I2C LCD",
        "Embedded C++",
        "Control Logic"
      ],
      "gallery": [
        {
          "src": "assets/projects/smart-lighting/prototype-lit.webp",
          "thumb": "assets/projects/smart-lighting/prototype-lit-thumb.webp",
          "caption": "Physical room prototype with the lamp illuminated and an LCD showing the sensor status."
        },
        {
          "src": "assets/projects/smart-lighting/circuit-diagram.webp",
          "thumb": "assets/projects/smart-lighting/circuit-diagram-thumb.webp",
          "caption": "Circuit design showing Arduino Uno, LDR module, PIR sensor, relay, LCD and breadboard."
        },
        {
          "src": "assets/projects/smart-lighting/hardware.webp",
          "thumb": "assets/projects/smart-lighting/hardware-thumb.webp",
          "caption": "Physical breadboard circuit with Arduino Uno, PIR sensor, relay and LCD."
        },
        {
          "src": "assets/projects/smart-lighting/prototype-overview.webp",
          "thumb": "assets/projects/smart-lighting/prototype-overview-thumb.webp",
          "caption": "Overview of the cardboard room model and assembled electronic components."
        },
        {
          "src": "assets/projects/smart-lighting/prototype-unlit.webp",
          "thumb": "assets/projects/smart-lighting/prototype-unlit-thumb.webp",
          "caption": "Room prototype with the lamp unlit and live sensor readings on the LCD."
        },
        {
          "src": "assets/projects/smart-lighting/motion-test.webp",
          "thumb": "assets/projects/smart-lighting/motion-test-thumb.webp",
          "caption": "Motion detection test using the PIR sensor, with the readings shown on the LCD."
        },
        {
          "src": "assets/projects/smart-lighting/lcd-status.webp",
          "thumb": "assets/projects/smart-lighting/lcd-status-thumb.webp",
          "caption": "Close-up of the LCD displaying light and motion sensor status."
        },
        {
          "src": "assets/projects/smart-lighting/control-code.webp",
          "thumb": "assets/projects/smart-lighting/control-code-thumb.webp",
          "caption": "Arduino code excerpt showing initialization, sensor reads and AND control logic."
        }
      ],
      "note": "Actual prototype photos, circuit diagram and firmware excerpt supplied for this project. Energy savings were not quantified in the supplied documentation."
    },
    travelGreen:{
      "category": "WEB / SUSTAINABILITY · TEAM PROJECT",
      "title": "TravelGreen — Explore Indonesia Responsibly",
      "description": "TravelGreen is a sustainable tourism website that encourages visitors to explore Indonesia’s natural beauty responsibly. The website presents nature destinations with search, regional filters and conservation-status filters to help visitors discover locations while considering environmental preservation. My contribution to this team project focused on sourcing high-quality digital assets and quality assurance (QA), including system testing to identify issues and support a reliable user experience.",
      "tags": [
        "Asset Sourcing",
        "Quality Assurance (QA)",
        "System Testing",
        "Digital Assets",
        "Sustainable Tourism"
      ],
      "gallery": [
        {
          "src": "assets/projects/travelgreen/homepage.webp",
          "thumb": "assets/projects/travelgreen/homepage-thumb.webp",
          "caption": "TravelGreen homepage promoting responsible exploration of Indonesia’s natural attractions."
        },
        {
          "src": "assets/projects/travelgreen/destinations.webp",
          "thumb": "assets/projects/travelgreen/destinations-thumb.webp",
          "caption": "Destination directory with search, region and conservation-status filters."
        },
        {
          "src": "assets/projects/travelgreen/team.webp",
          "thumb": "assets/projects/travelgreen/team-thumb.webp",
          "caption": "Team page documenting the asset sourcing and quality assurance role."
        }
      ],
      "url": "https://travel-green-jet.vercel.app/",
      "note": "Original project screenshots supplied for this portfolio, including the team page documenting my role."
    },
    siLele:{
      "category": "IOT / NETWORK PERFORMANCE · TEAM PROJECT · 2026",
      "title": "SiLeleIoT — Analisis Performa Protokol Komunikasi pada Sistem Monitoring Kolam Lele Berbasis IoT",
      "description": "Our team built SiLeleIoT to track pH, temperature and water level in a catfish pond. Three ESP32 nodes sent readings to a server over MQTT, HTTP and WebSocket. We compared the protocols under normal conditions and controlled changes in latency, packet loss and bandwidth. We kept the hardware, payload format and size, transmission interval, message count and test duration consistent. Our QoS analysis focused on delay, jitter and packet loss using TIPHON as a reference. We measured throughput as a supporting metric and examined response time, goodput and protocol overhead separately.",
      "tags": [
        "ESP32",
        "MQTT",
        "HTTP",
        "WebSocket",
        "PostgreSQL",
        "Wireshark",
        "QoS"
      ],
      "gallery": [
        {
          "src": "assets/projects/silele-iot/monitoring.webp",
          "thumb": "assets/projects/silele-iot/monitoring-thumb.webp",
          "caption": "A phone displays live water readings beside the ESP32 boards and sensor wiring."
        },
        {
          "src": "assets/projects/silele-iot/dashboard.jpg",
          "thumb": "assets/projects/silele-iot/dashboard-thumb.webp",
          "caption": "The SiLeleIoT dashboard compares uplink overhead, TCP round-trip times and frame intervals across protocols."
        },
        {
          "src": "assets/projects/silele-iot/login.webp",
          "thumb": "assets/projects/silele-iot/login-thumb.webp",
          "caption": "Sign-in page for the SiLeleIoT monitoring dashboard."
        },
        {
          "src": "assets/projects/silele-iot/tank.jpg",
          "thumb": "assets/projects/silele-iot/tank-thumb.webp",
          "caption": "Test tank with submerged sensors and a workstation recording network traffic."
        },
        {
          "src": "assets/projects/silele-iot/hardware.jpg",
          "thumb": "assets/projects/silele-iot/hardware-thumb.webp",
          "caption": "Three ESP32 sensor nodes connect through a MikroTik router to the Linux gateway and Ubuntu server."
        },
        {
          "src": "assets/projects/silele-iot/network.webp",
          "thumb": "assets/projects/silele-iot/network-thumb.webp",
          "caption": "Network topology for the sensor nodes, Raspberry Pi gateway, server and dashboard users."
        },
        {
          "src": "assets/projects/silele-iot/captures.webp",
          "thumb": "assets/projects/silele-iot/captures-thumb.webp",
          "caption": "Traffic captures grouped by bandwidth, latency and packet loss, with and without AES."
        },
        {
          "src": "assets/projects/silele-iot/database.webp",
          "thumb": "assets/projects/silele-iot/database-thumb.webp",
          "caption": "PostgreSQL on the server lists the smartpond database."
        },
        {
          "src": "assets/projects/silele-iot/team.jpeg",
          "thumb": "assets/projects/silele-iot/team-thumb.webp",
          "caption": "Our team with the monitoring prototype and dashboard at the project demonstration."
        }
      ],
      "note": "The dashboard shows TCP round-trip time and frame intervals. These measurements are distinct from one-way delay and jitter."
    },
    bankSampah:{
      "category": "WEB / ENVIRONMENT · 2020",
      "title": "Bank Sampah — Digital Waste Industry",
      "description": "Bank Sampah is a website designed to educate Indonesian communities about responsible waste disposal and help make waste collection easier and more timely. It promotes sorting organic waste, inorganic waste, hazardous and toxic (B3) waste, and paper. The concept connects sorted waste with craftspeople and collectors so that materials can be repurposed into products or recycled. The website showcases educational articles, a gallery, a discussion forum, and digital service concepts such as GoTrash and an educational game.",
      "tags": [
        "Web Development",
        "Environmental Education",
        "Waste Sorting",
        "Recycling",
        "Community Awareness"
      ],
      "gallery": [
        {
          "src": "assets/projects/bank-sampah/homepage.webp",
          "thumb": "assets/projects/bank-sampah/homepage-thumb.webp",
          "caption": "Homepage introducing the digital waste-industry concept, educational content and services."
        },
        {
          "src": "assets/projects/bank-sampah/information.webp",
          "thumb": "assets/projects/bank-sampah/information-thumb.webp",
          "caption": "Information page presenting waste-management articles and educational initiatives."
        },
        {
          "src": "assets/projects/bank-sampah/article-detail.webp",
          "thumb": "assets/projects/bank-sampah/article-detail-thumb.webp",
          "caption": "GoTrash article explaining the waste-collection concept during the COVID-19 pandemic."
        },
        {
          "src": "assets/projects/bank-sampah/gallery.webp",
          "thumb": "assets/projects/bank-sampah/gallery-thumb.webp",
          "caption": "Gallery of waste-sorting activities, digital concepts and environmental content."
        },
        {
          "src": "assets/projects/bank-sampah/gallery-detail.webp",
          "thumb": "assets/projects/bank-sampah/gallery-detail-thumb.webp",
          "caption": "Gallery detail page illustrating waste separation, with sharing, rating and comment interfaces."
        },
        {
          "src": "assets/projects/bank-sampah/services.webp",
          "thumb": "assets/projects/bank-sampah/services-thumb.webp",
          "caption": "Services page showcasing Android application, game and web development concepts."
        },
        {
          "src": "assets/projects/bank-sampah/game-detail.webp",
          "thumb": "assets/projects/bank-sampah/game-detail-thumb.webp",
          "caption": "Tractor Chicken Trash educational game detail page as presented in the original website."
        },
        {
          "src": "assets/projects/bank-sampah/forum.webp",
          "thumb": "assets/projects/bank-sampah/forum-thumb.webp",
          "caption": "Community discussion forum interface with email and comment fields."
        }
      ],
      "url": "https://raflisptra.github.io/WOTA64JKT/",
      "note": "Original 2020 website screenshots supplied for this portfolio. Contact details, forum email addresses and location details are masked on the portfolio copies. Service and forum interfaces are shown as documented; live functionality has not been independently verified."
    },
  };
  const replaceTags = (node, tags) => node.replaceChildren(...tags.map(tag => Object.assign(document.createElement('span'),{textContent:tag})));
  let step = -1, featureTrigger = null, lenis = null, vanta = null, lottieAnim = null;
  let motion = window.Motion;
  function updateFeature(index, animate = true) {
    index = Math.max(0,Math.min(features.length-1,index));
    if (step === index) return;
    step = index;
    const f = features[index], n = String(index+1).padStart(2,'0');
    $('#feature-label').textContent = `${n} / ${f.label}`;
    $('#feature-number').textContent = n;
    $('#feature-title').textContent = f.title;
    $('#feature-description').textContent = f.description;
    replaceTags($('#feature-tags'),f.tags);
    $('#step-count').textContent = `${n} / 03`;
    $('#step-progress').style.width = `${(index+1)/features.length*100}%`;
    $$('[data-step]').forEach(b => b.setAttribute('aria-pressed',String(Number(b.dataset.step)===index)));
    if (animate && !reduced) {
      if (motion?.animate) motion.animate('#feature-copy',{opacity:[0.25,1],y:[9,0]},{duration:.33});
      else $('#feature-copy').animate([{opacity:.25,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:330,easing:'ease-out'});
    }
  }
  updateFeature(0,false);
  function goTo(y, immediate = false) {
    if (lenis) lenis.scrollTo(y,{immediate});
    else window.scrollTo({top:y,behavior:reduced||immediate?'instant':'smooth'});
  }
  $$('[data-step]').forEach(b=>b.addEventListener('click',()=>{
    const index=Number(b.dataset.step);
    if(featureTrigger){const range=featureTrigger.end-featureTrigger.start;goTo(featureTrigger.start+range*((index+.5)/features.length));}
    else updateFeature(index);
  }));
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    const target=document.getElementById(a.hash.slice(1));if(!target)return;
    e.preventDefault();
    const header=$('.header').offsetHeight;
    const y=target.id==='home'?0:target.getBoundingClientRect().top+window.scrollY-header;
    goTo(y);
    history.replaceState(null,'',a.hash);
    if(a.classList.contains('skip')){target.tabIndex=-1;target.focus({preventScroll:true});}
  }));
  // Credentials: native dialog, lightweight static thumbnails, and accessible filtering.
  const credentialDialog=$('#credential-dialog');
  const credentialDocument=$('#credential-document');
  const credentialCards=$$('#credential-grid .credential-card');
  const filterButtons=$$('[data-filter]');
  const more=$('#credential-more');
  let credentialFilter='All', credentialExpanded=false, credentialOpener=null;
  function renderCredentials(){
    const matches=credentialCards.filter(c=>credentialFilter==='All'||c.dataset.category===credentialFilter);
    const visible=credentialExpanded?matches:matches.slice(0,6);
    credentialCards.forEach(c=>{c.hidden=!visible.includes(c);});
    filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===credentialFilter)));
    $('#credential-count').textContent=`${visible.length} / ${matches.length} credentials`;
    more.hidden=matches.length<=6;
    more.textContent=credentialExpanded?'Show less ↑':'View all credentials ↓';
    requestAnimationFrame(()=>window.ScrollTrigger?.refresh());
  }
  $('.credential-toolbar').hidden=false;
  filterButtons.forEach(b=>b.addEventListener('click',()=>{credentialFilter=b.dataset.filter;credentialExpanded=false;renderCredentials();}));
  more.addEventListener('click',()=>{credentialExpanded=!credentialExpanded;renderCredentials();});
  renderCredentials();
  $$('[data-preview]').forEach(link=>link.addEventListener('click',e=>{
    if(!credentialDialog.showModal||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();credentialOpener=link;
    const source=link.getAttribute('href');
    const isPDF=/\.pdf$/i.test(source);
    $('#credential-dialog-title').textContent=link.dataset.title;
    $('#credential-original').href=source;
    const extra=$('#credential-extra');extra.hidden=!link.dataset.extra;
    if(link.dataset.extra)extra.href=link.dataset.extra;else extra.removeAttribute('href');
    // Mobile browsers vary in inline PDF support; show a thumbnail plus the original link.
    const inlinePDF=isPDF&&matchMedia('(min-width: 651px)').matches;
    const media=document.createElement(inlinePDF?'iframe':'img');
    if(inlinePDF){media.title=link.dataset.title+' PDF preview';media.src=source;}
    else{media.alt=link.dataset.title+' certificate';media.src=isPDF?link.dataset.thumb:source;}
    credentialDocument.replaceChildren(media);
    $('.credential-note').textContent=isPDF?'If the embedded PDF does not display, open the original document in a new tab.':'Open the original image for full resolution.';
    credentialDialog.showModal();lenis?.stop();$('.credential-close').focus();
  }));
  $('.credential-close').addEventListener('click',()=>credentialDialog.close());
  credentialDialog.addEventListener('click',e=>{if(e.target===credentialDialog)credentialDialog.close();});
  credentialDialog.addEventListener('close',()=>{credentialDocument.replaceChildren();lenis?.start();credentialOpener?.focus({preventScroll:true});});
  // Project details and optional photo galleries. Other projects keep their original content.
  const dialog=$('#project-dialog'), galleryNode=$('#project-gallery'), thumbs=$('#gallery-thumbs');
  let opener=null, activeProject=null, galleryIndex=0;
  function showGalleryImage(index){
    const images=activeProject?.gallery||[];if(!images.length)return;
    galleryIndex=(index+images.length)%images.length;
    const image=images[galleryIndex];
    $('#gallery-image').src=image.src;$('#gallery-image').alt=image.caption;
    $('#gallery-caption').textContent=image.caption;
    $('#gallery-count').textContent=`${String(galleryIndex+1).padStart(2,'0')} / ${String(images.length).padStart(2,'0')}`;
    $('#gallery-full').href=image.src;
    $$('button',thumbs).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===galleryIndex)));
    const active=thumbs.children[galleryIndex];
    if(active){const left=active.offsetLeft; if(left<thumbs.scrollLeft||left+active.offsetWidth>thumbs.scrollLeft+thumbs.clientWidth)thumbs.scrollLeft=left-(thumbs.clientWidth-active.offsetWidth)/2;}
  }
  function prepareProject(p){
    activeProject=p;galleryIndex=0;thumbs.replaceChildren();
    $('#dialog-category').textContent=p.category;$('#dialog-title').textContent=p.title;$('#dialog-description').textContent=p.description;replaceTags($('#dialog-tags'),p.tags);
    const hasGallery=Boolean(p.gallery?.length);galleryNode.hidden=!hasGallery;dialog.classList.toggle('has-gallery',hasGallery);
    if(hasGallery){p.gallery.forEach((image,i)=>{const b=document.createElement('button');b.type='button';b.className='gallery-thumb';b.setAttribute('aria-label',`Image ${i+1}: ${image.caption}`);b.setAttribute('aria-pressed','false');const img=document.createElement('img');img.src=image.thumb;img.alt='';img.loading='lazy';img.decoding='async';b.append(img);b.addEventListener('click',()=>showGalleryImage(i));thumbs.append(b);});showGalleryImage(0);thumbs.scrollLeft=0;}
    else{$('#gallery-image').removeAttribute('src');$('#gallery-full').removeAttribute('href');}
    $('#project-links').hidden=!p.url;
    const projectLink=$('#project-live'), linkNote=$('#project-link-note');
    projectLink.textContent=p.linkLabel||'Visit website ↗';
    if(p.url)projectLink.href=p.url;else projectLink.removeAttribute('href');
    linkNote.textContent=p.linkNote||'';linkNote.hidden=!p.linkNote;
    $('#dialog-note').textContent=p.note||'Project overview — visual above is illustrative, not a live screenshot.';
  }
  function openProject(key, trigger){
    const p=projects[key];if(!p||dialog.open)return;opener=trigger;prepareProject(p);
    dialog.showModal();dialog.scrollTop=0;lenis?.stop();$('.dialog-close').focus({preventScroll:true});
  }
  $$('.project-open').forEach(b=>b.addEventListener('click',()=>openProject(b.dataset.project,b)));
  $('.gallery-prev').addEventListener('click',()=>showGalleryImage(galleryIndex-1));
  $('.gallery-next').addEventListener('click',()=>showGalleryImage(galleryIndex+1));
  dialog.addEventListener('keydown',e=>{if(!activeProject?.gallery?.length||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showGalleryImage(galleryIndex+(e.key==='ArrowRight'?1:-1));}});
  $('.dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{activeProject=null;$('#gallery-image').removeAttribute('src');thumbs.replaceChildren();lenis?.start();opener?.focus({preventScroll:true});});
  $('#year').textContent=String(new Date().getFullYear());
  // Vanta NET. Static SVG background remains if WebGL is unavailable.
  if(!reduced && window.VANTA?.NET && window.THREE){try{
    vanta=window.VANTA.NET({el:'#vanta-net',THREE:window.THREE,mouseControls:true,touchControls:false,gyroControls:false,minHeight:200,minWidth:200,scale:1,scaleMobile:1.4,color:parseInt(brand.slice(1),16),backgroundColor:0x111714,points:matchMedia('(max-width:650px)').matches?7:10,maxDistance:20,spacing:18,showDots:true});
  }catch(e){console.warn('Vanta fallback:',e);}}
  // Rough Notation uses a genuine hand-drawn highlight; CSS fallback is always legible.
  const highlight=$('#web-highlight');let annotation=null;
  function showHighlight(){
    if(!window.RoughNotation?.annotate)return;
    try{annotation=window.RoughNotation.annotate(highlight,{type:'highlight',color:brand,animationDuration:900,animate:!reduced,iterations:2,padding:3,multiline:true});annotation.show();highlight.classList.add('rough-ready');}catch(e){console.warn('Highlight fallback:',e);}
  }
  if(document.fonts?.ready)document.fonts.ready.then(()=>{if(!reduced)setTimeout(showHighlight,250);else showHighlight()});else showHighlight();
  // Original vector Lottie composition, embedded to avoid external animation asset / CORS.
  const stat=(k)=>({a:0,k});
  const transform=(position=[0,0],rotation=0)=>({ty:'tr',p:stat(position),a:stat([0,0]),s:stat([100,100]),r:stat(rotation),o:stat(100),sk:stat(0),sa:stat(0)});
  const stroke=(color,width=2)=>({ty:'st',c:stat(color),o:stat(100),w:stat(width),lc:2,lj:2,ml:4});
  const fill=(color)=>({ty:'fl',c:stat(color),o:stat(100),r:1});
  const rect=(p,s,r=0)=>({ty:'rc',d:1,p:stat(p),s:stat(s),r:stat(r)});
  const ellipse=(p,s)=>({ty:'el',d:1,p:stat(p),s:stat(s)});
  const path=(v)=>({ty:'sh',ks:stat({i:v.map(()=>[0,0]),o:v.map(()=>[0,0]),v,c:false})});
  const group=(name,items)=>({ty:'gr',nm:name,it:[...items,transform()]});
  const lime=[.835,.98,.47,1],muted=[.43,.57,.42,1];
  function layer(ind,name,shapes,pos=[120,100],rotation=0){return {ddd:0,ind,ty:4,nm:name,sr:1,ks:{o:stat(100),r:typeof rotation==='object'?rotation:stat(rotation),p:stat([...pos,0]),a:stat([0,0,0]),s:stat([100,100,100])},ao:0,shapes,ip:0,op:180,st:0,bm:0};}
  const rotate={a:1,k:[{t:0,s:[0],e:[360],i:{x:[.667],y:[.667]},o:{x:[.333],y:[.333]}},{t:180,s:[360]}]};
  const composition={v:'5.12.2',fr:30,ip:0,op:180,w:240,h:200,nm:'Connected code orbit',ddd:0,assets:[],layers:[
    layer(1,'Orbiting signal',[group('Orbit ring',[ellipse([0,0],[164,164]),stroke(muted,1)]),group('Signal dot',[ellipse([0,-82],[8,8]),fill(lime)]),group('Signal dot two',[ellipse([0,82],[5,5]),fill(lime)])],[120,100],rotate),
    layer(2,'Code window',[group('Window',[rect([0,0],[142,98],10),stroke(lime,1.5)]),group('Toolbar',[path([[-71,-27],[71,-27]]),stroke(muted,1.5)]),group('Dot A',[ellipse([-58,-38],[5,5]),fill(lime)]),group('Dot B',[ellipse([-47,-38],[5,5]),fill(muted)]),group('Dot C',[ellipse([-36,-38],[5,5]),fill(muted)]),group('Code left',[path([[-12,-10],[-31,6],[-12,22]]),stroke(lime,2.5)]),group('Code right',[path([[12,-10],[31,6],[12,22]]),stroke(lime,2.5)]),group('Code slash',[path([[5,-15],[-5,27]]),stroke(muted,1.8)])])
  ]};
  if(window.lottie?.loadAnimation){try{
    lottieAnim=window.lottie.loadAnimation({container:$('#feature-lottie'),renderer:'svg',loop:!reduced,autoplay:false,animationData:composition,rendererSettings:{preserveAspectRatio:'xMidYMid meet'}});
    lottieAnim.setSpeed(.55);
    lottieAnim.addEventListener('DOMLoaded',()=>{$('.lottie-wrap').classList.add('lottie-ready');if(reduced)lottieAnim.goToAndStop(0,true);});
    if(!reduced){const lottieObserver=new IntersectionObserver(([e])=>e.isIntersecting?lottieAnim.play():lottieAnim.pause(),{threshold:.1});lottieObserver.observe($('.lottie-wrap'));}
  }catch(e){console.warn('Lottie fallback:',e);}}
  // GSAP and Lenis share a single scroll clock. Reduced motion uses native scrolling.
  const gsap=window.gsap, ST=window.ScrollTrigger;
  if(gsap&&ST){gsap.registerPlugin(ST);}
  if(!reduced && window.Lenis && gsap && ST){
    lenis=new window.Lenis({duration:1.05,smoothWheel:true,syncTouch:false,autoRaf:false});
    lenis.on('scroll',ST.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
  }
  // Motion entrance and hover use separate DOM layers from GSAP pin transforms.
  function setupMotion(lib){
    if(!lib?.animate || reduced)return;
    motion=lib;
    const cards=$$('.card-reveal');
    if(lib.inView){cards.forEach(card=>lib.inView(card,()=>{lib.animate(card,{opacity:[.35,1]},{duration:.5,ease:'easeOut'});lib.animate($('.card-inner',card),{y:[15,0]},{duration:.55,ease:'easeOut'});},{amount:.15}));}
    if(lib.hover){cards.forEach(card=>lib.hover(card,()=>{const inner=$('.card-inner',card);lib.animate(inner,{scale:1.018},{duration:.22});return ()=>lib.animate(inner,{scale:1},{duration:.25});}));}
  }
  if(motion?.animate)setupMotion(motion);
  else if(!reduced && location.protocol!=='file:')import('https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm').then(setupMotion).catch(()=>{});
  if(!reduced && gsap && ST){
    // Only Expertise remains pinned; Selected Work uses its own native carousel.
    const mm=gsap.matchMedia();
    mm.add('(min-width: 901px) and (min-height: 720px)',()=>{
      const header=()=>$('.header').offsetHeight;
      const feature=$('.feature-pin');
      if(feature.offsetHeight+header()+18<innerHeight){
        featureTrigger=ST.create({trigger:feature,start:()=>`top ${header()+8}px`,end:()=>`+=${innerHeight*2.25}`,pin:true,anticipatePin:1,invalidateOnRefresh:true,onUpdate:s=>updateFeature(Math.min(features.length-1,Math.floor(s.progress*features.length)))});
      }
      return ()=>{featureTrigger?.kill();featureTrigger=null;};
    });
    // Background descends relative to hero (moves slower than foreground on page scroll).
    mm.add('(min-width: 651px)',()=>{
      gsap.to('.hero-bg',{y:()=>$('.hero').offsetHeight*.25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true,invalidateOnRefresh:true}});
      gsap.to('.hero-visual',{y:()=>-$('.hero').offsetHeight*.07,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true,invalidateOnRefresh:true}});
    });
    $$('.reveal-title').forEach(h=>{
      const text=h.textContent.trim();h.setAttribute('aria-label',text);h.replaceChildren();
      text.split(/\s+/).forEach((word,i)=>{if(i)h.append(' ');const mask=document.createElement('span');mask.className='word-mask';mask.setAttribute('aria-hidden','true');const span=document.createElement('span');span.className='word';span.textContent=word;mask.append(span);h.append(mask);});
      gsap.from($$('.word',h),{yPercent:105,opacity:0,duration:.65,stagger:.075,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 94%',once:true}});
    });
    document.fonts?.ready.then(()=>ST.refresh());window.addEventListener('load',()=>ST.refresh(),{once:true});
  }
  // Loopem is compiled locally from the supplied MIT-licensed v0.1.0 source.
  // Keep the earlier native carousel as a fallback if the module cannot load.
  function setupNativeCarousel(){
  // Selected Work: native, responsive autoplay carousel. No additional CDN.
  const viewport=$('#work-carousel');
  const cards=$$('.work-track .project-card',viewport);
  const navigation=$('#work-navigation');
  const prev=$('#work-prev'), next=$('#work-next'), toggle=$('#work-toggle');
  const range=$('#work-range'), meter=$('.work-meter i');
  const AUTOPLAY_DELAY=4500; // milliseconds between settled slides
  const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=motionPreference.matches, visible=false, hovering=false, touching=false;
  let timer=null, pendingIndex=null;
  const format=n=>String(n).padStart(2,'0');
  const maxScroll=()=>Math.max(0,viewport.scrollWidth-viewport.clientWidth);
  const stops=()=>cards.map(c=>Math.min(maxScroll(),c.offsetLeft)).filter((x,i,a)=>i===0||x-a[i-1]>2);
  const closest=(values,x)=>values.reduce((best,v,i)=>Math.abs(v-x)<Math.abs(values[best]-x)?i:best,0);
  function updateCarousel(){
    const values=stops(), x=viewport.scrollLeft;
    const first=closest(values,x);
    const last=cards.reduce((n,c,i)=>c.offsetLeft<x+viewport.clientWidth-2?i+1:n,first+1);
    range.textContent=`${format(first+1)} — ${format(last)} / ${format(cards.length)}`;
    meter.style.width=`${cards.length?100*last/cards.length:100}%`;
    prev.disabled=next.disabled=values.length<2;
    toggle.disabled=values.length<2;
    if(pendingIndex!==null && Math.abs(x-values[pendingIndex])<2)pendingIndex=null;
  }
  function updateToggle(){
    toggle.setAttribute('aria-label',paused?'Play automatic slideshow':'Pause automatic slideshow');
    toggle.children[0].textContent=paused?'▶':'❚❚';
    toggle.children[1].textContent=paused?'Play':'Pause';
  }
  function schedule(){
    clearTimeout(timer);
    if(paused||!visible||document.hidden||hovering||touching||viewport.contains(document.activeElement)||document.querySelector('dialog[open]')||maxScroll()<2)return;
    timer=setTimeout(()=>{
      if(paused||!visible||document.hidden||hovering||touching||viewport.contains(document.activeElement)||document.querySelector('dialog[open]'))return;
      move(1);
    },AUTOPLAY_DELAY);
  }
  function move(direction){
    const values=stops();if(values.length<2)return;
    const index=pendingIndex??closest(values,viewport.scrollLeft);
    pendingIndex=(index+direction+values.length)%values.length;
    viewport.scrollTo({left:values[pendingIndex],behavior:motionPreference.matches?'instant':'smooth'});
    schedule();
  }
  navigation.hidden=false;
  viewport.classList.add('carousel-ready');
  updateToggle();updateCarousel();
  prev.addEventListener('click',()=>move(-1));
  next.addEventListener('click',()=>move(1));
  toggle.addEventListener('click',()=>{paused=!paused;updateToggle();schedule();});
  viewport.addEventListener('scroll',()=>{updateCarousel();schedule();},{passive:true});
  viewport.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovering=true;schedule();}});
  viewport.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hovering=false;schedule();}});
  viewport.addEventListener('pointerdown',()=>{touching=true;pendingIndex=null;schedule();});
  const endPointer=()=>{touching=false;schedule();};
  window.addEventListener('pointerup',endPointer);window.addEventListener('pointercancel',endPointer);
  viewport.addEventListener('wheel',()=>{pendingIndex=null;schedule();},{passive:true});
  viewport.addEventListener('focusin',schedule);
  viewport.addEventListener('focusout',()=>requestAnimationFrame(schedule));
  viewport.addEventListener('keydown',e=>{
    if(e.target!==viewport)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}
  });
  document.addEventListener('visibilitychange',schedule);
  [dialog,credentialDialog].forEach(d=>new MutationObserver(schedule).observe(d,{attributes:true,attributeFilter:['open']}));
  motionPreference.addEventListener('change',e=>{if(e.matches){paused=true;updateToggle();}schedule();});
  new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.4;schedule();},{threshold:[0,.4]}).observe(viewport);
  new ResizeObserver(()=>{pendingIndex=null;updateCarousel();schedule();}).observe(viewport);
  }
  async function setupLoopemCarousel(){
    const {createPicker}=await import('./vendor/loopem/index.js');
    const {stack}=await import('./vendor/loopem/layouts/stack.js');
    const viewport=$('#work-carousel'), originalTrack=$('.work-track',viewport);
    const items=$$('.project-card',originalTrack).map(card=>({
      template:card, key:$('.project-open',card).dataset.project,
      title:$('h3',card).textContent
    }));
    const prev=$('#work-prev'), next=$('#work-next'), toggle=$('#work-toggle'), details=$('#work-details');
    const range=$('#work-range'), meter=$('.work-meter i');
    const motionPref=matchMedia('(prefers-reduced-motion: reduce)');
    const AUTOPLAY_DELAY=4500;
    let picker=null, active=0, lastWidth=0, height=0;
    let paused=motionPref.matches, visible=false, hovered=false, pointer=null, timer=null;
    let resizeFrame=0;
    const fmt=n=>String(n).padStart(2,'0');
    function renderItem(item){
      const card=item.template.cloneNode(true);
      card.classList.remove('card-reveal');
      card.dataset.projectKey=item.key;
      // Listbox options should not contain nested focusable buttons.
      // Keep the existing visual affordances; pointer activation is handled below.
      $$('button',card).forEach(button=>{
        const surface=document.createElement('div');
        surface.className=button.className;
        surface.dataset.openProject=item.key;
        surface.innerHTML=button.innerHTML;
        button.replaceWith(surface);
      });
      const label=document.createElement('span');
      label.className='stack-deck-label';
      label.textContent=item.title;
      label.setAttribute('aria-hidden','true');
      card.append(label);
      return card;
    }
    function syncInfo(index){
      active=index;
      range.textContent=`${fmt(index+1)} / ${fmt(items.length)}`;
      meter.style.width=`${100*(index+1)/items.length}%`;
      details.setAttribute('aria-label',`View project: ${items[index].title}`);
    }
    function syncToggle(){
      toggle.setAttribute('aria-label',paused?'Play automatic slideshow':'Pause automatic slideshow');
      toggle.children[0].textContent=paused?'▶':'❚❚';
      toggle.children[1].textContent=paused?'Play':'Pause';
    }
    function canPlay(){
      return picker&&!paused&&!motionPref.matches&&visible&&!document.hidden&&!hovered&&!pointer&&
        !viewport.contains(document.activeElement)&&!document.querySelector('dialog[open]')&&
        !viewport.classList.contains('loopem-moving');
    }
    function schedule(){
      clearTimeout(timer);
      if(canPlay())timer=setTimeout(()=>{if(canPlay())picker.next();},AUTOPLAY_DELAY);
    }
    function move(direction){
      clearTimeout(timer);
      if(!picker)return;
      if(motionPref.matches)picker.scrollTo((active+direction+items.length)%items.length,{animate:false});
      else direction>0?picker.next():picker.previous();
    }
    function mount(){
      const w=viewport.clientWidth, gap=parseFloat(getComputedStyle(originalTrack).gap)||parseFloat(getComputedStyle(viewport).getPropertyValue('--gap'))||14;
      if(w<1)return;
      // Stack is vertical by design: the front card exits upwards.
      const mobile=innerWidth<=650;
      const cardWidth=Math.floor(Math.min(540,w*(mobile?.94:.84)));
      const slide=mobile?105:140, offset=mobile?52:56;
      const preset=stack({slide,offset,depth:30,shrink:.035,reach:3,perspective:1200});
      if(picker)picker.destroy();
      clearTimeout(timer);
      viewport.style.setProperty('--loopem-card-width',`${cardWidth}px`);
      const measure=document.createElement('div');
      measure.className='loopem-measure';measure.setAttribute('aria-hidden','true');measure.inert=true;
      items.forEach(item=>measure.append(renderItem(item)));
      viewport.append(measure);
      height=Math.ceil(Math.max(...[...measure.children].map(c=>c.getBoundingClientRect().height)))+2;
      measure.remove();
      viewport.style.setProperty('--loopem-card-height',`${height}px`);
      // Leave room for the departing card and the visible strips below it.
      const top=Math.ceil(slide*.65)+10;
      const bottom=offset*2+20;
      viewport.style.setProperty('--stack-stage-height',`${Math.ceil(height+top+bottom)}px`);
      viewport.style.setProperty('--stack-origin-y',`${Math.ceil(top+height/2)}px`);
      originalTrack.remove();
      viewport.classList.add('loopem-ready','stack-ready');
      picker=createPicker(viewport,{
        items,renderItem,...preset,
        loop:'wrap',stiffness:12,
        select:'auto',initialIndex:active
      });
      const updateSlots=({offset})=>{
        picker.getSlots().forEach(slot=>{
          const p=preset.layout(slot.key-offset);
          if(p.opacity>.02)slot.element.removeAttribute('aria-hidden');else slot.element.setAttribute('aria-hidden','true');
        });
      };
      picker.on('move',updateSlots,{immediate:true});
      picker.on('change',({index})=>syncInfo(index),{immediate:true});
      picker.on('settle',schedule);
      lastWidth=w;
      schedule();
    }
    // Set up before exposing controls. Original HTML remains as non-JS fallback.
    viewport.classList.add('loopem-measuring');
    mount();viewport.classList.remove('loopem-measuring');
    if(!picker)throw new Error('Carousel has no measurable width');
    $('#work-navigation').hidden=false;details.hidden=false;
    syncToggle();
    prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
    toggle.addEventListener('click',()=>{paused=!paused;syncToggle();schedule();});
    details.addEventListener('click',()=>openProject(items[active].key,details));
    viewport.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;schedule();}});
    viewport.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hovered=false;schedule();}});
    // A tap on the screenshot or arrow opens the original modal; a drag never does.
    viewport.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      pointer={id:e.pointerId,x:e.clientX,y:e.clientY,dragged:false,key:e.target.closest('[data-open-project]')?.dataset.openProject};schedule();
    },true);
    window.addEventListener('pointermove',e=>{if(pointer?.id===e.pointerId&&Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>7)pointer.dragged=true;},{passive:true});
    function finishPointer(e){
      if(pointer?.id!==e.pointerId)return;
      const tap=e.type==='pointerup'&&!pointer.dragged&&Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)<=7;
      const key=tap?pointer.key:null;pointer=null;
      if(key)requestAnimationFrame(()=>{openProject(key,details);schedule();});
      else requestAnimationFrame(schedule);
    }
    window.addEventListener('pointerup',finishPointer);window.addEventListener('pointercancel',finishPointer);
    window.addEventListener('blur',()=>{pointer=null;hovered=false;schedule();});
    // Do not let a vertical infinite deck trap the page's wheel scrolling.
    viewport.addEventListener('wheel',e=>e.stopImmediatePropagation(),{capture:true,passive:true});
    viewport.addEventListener('focusin',schedule);viewport.addEventListener('focusout',()=>requestAnimationFrame(schedule));
    viewport.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopImmediatePropagation();openProject(items[active].key,details);}
      else if(!motionPref.matches&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();move(e.key==='ArrowRight'?1:-1);}
      else if(motionPref.matches&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(e.key)){
        e.preventDefault();e.stopImmediatePropagation();
        const target=e.key==='Home'?0:e.key==='End'?items.length-1:(active+({ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1,PageUp:-5,PageDown:5}[e.key])+items.length)%items.length;
        picker.scrollTo(target,{animate:false});
      }
    },true);
    document.addEventListener('visibilitychange',schedule);
    [dialog,credentialDialog].forEach(d=>new MutationObserver(schedule).observe(d,{attributes:true,attributeFilter:['open']}));
    motionPref.addEventListener('change',e=>{if(e.matches){paused=true;syncToggle();}schedule();});
    new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.4;schedule();},{threshold:[0,.4]}).observe(viewport);
    const resize=()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{if(Math.abs(viewport.clientWidth-lastWidth)>1)mount();});};
    new ResizeObserver(resize).observe(viewport);window.addEventListener('resize',resize);
    document.fonts?.ready.then(()=>{if(picker)mount();window.ScrollTrigger?.refresh();});
  }
  setupLoopemCarousel().catch(error=>{console.warn('Loopem unavailable; native carousel fallback.',error);if($('#work-carousel .work-track'))setupNativeCarousel();});
})();
