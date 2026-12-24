import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, Cloud, Layers, Workflow, Shield, Zap, Box, Code2, Activity, Terminal, Camera, Music, Eye } from 'lucide-react';

const customApps = [
  {
    title: 'MEDIC — Family Medicine Routine & Inventory Guardian',
    reason: 'Why it was built: Commercial healthcare apps enforce cloud surveillance, subscription walls, or require constant internet access. Razel Tech engineered a 100% offline-first PWA for multi-generational Indian households featuring an interactive monthly dose calendar adherence engine, 145+ PMBJP Jan Aushadhi generic formulations, natural voice guidance, client-side packaging OCR, and 1-tap WhatsApp pharmacy refills.',
    icon: <Activity size={24} className="text-cyber-green" />,
    links: [
      { label: 'Launch Live PWA', url: 'https://razeltech.github.io/medic/' }
    ]
  },
  {
    title: 'Chess Arena 3D — Grandmaster WebGL Arena',
    reason: 'Why it was built: Web chess is typically limited to flat 2D boards with heavy backend servers. Razel Tech engineered a tournament-grade 3D chess environment with realistic Three.js WebGL graphics, procedural Web Worker minimax AI bot, and peer-to-peer WebRTC multiplayer via PeerJS with zero server overhead.',
    icon: <Box size={24} className="text-cyber-blue" />,
    links: [
      { label: 'Launch Live Arena', url: 'https://razeltech.github.io/chessarena/' }
    ]
  },
  {
    title: 'Jwala — Pure Light Diwali Courtyard',
    reason: 'Why it was built: Festival software is often static or ad-riddled. Razel Tech synthesized an emission-free festive courtyard using HTML5 Canvas particle dynamics and procedural Web Audio DSP to generate realistic flame convection, ballistic rocket ascents, and concussive sound waves with zero sampled audio.',
    icon: <Zap size={24} className="text-cyber-green" />,
    links: [
      { label: 'Launch Courtyard', url: 'https://razeltech.github.io/diwali/' }
    ]
  },
  {
    title: 'PURGE — Metadata & C2PA Sanitizer',
    reason: 'Why it was built: Social media platforms parse invisible C2PA cryptographic manifests and EXIF tags to automatically flag images with AI warning badges and suppress organic reach. Razel Tech engineered a 100% in-browser, zero-cloud binary sanitizer that neutralizes provenance manifests, GPS tracking, and generator signatures before publishing.',
    icon: <Shield size={24} className="text-cyber-green" />,
    links: [
      { label: 'Launch Tool', url: 'https://razeltech.github.io/purge/' }
    ]
  },
  {
    title: 'MAHATI — Virtual Music Studio',
    reason: 'Why it was built: In-browser music tools are typically laggy, reliant on heavy sample downloads, or single-touch limited. Razel Tech engineered a 100% procedural Web Audio workstation with sustained polyphonic voices, physics-modeled guitar frets, bowed strings, drum stage, and local IndexedDB session recording.',
    icon: <Music size={24} className="text-cyber-green" />,
    links: [
      { label: 'Launch Studio', url: 'https://razeltech.github.io/virtual-music-studio/' }
    ]
  },
  {
    title: 'Divya Drusti — Spatial Vision Studio',
    reason: 'Why it was built: Web-based augmented reality usually requires bulky app installs or sends sensitive video to the cloud. Razel Tech built a zero-cloud, 100% on-device spatial interaction lab using WebGL2 shaders and MediaPipe AI for real-time facial mesh, AI hair/makeup simulation, kinetic gesture spells, and 3D motion capture.',
    icon: <Eye size={24} className="text-cyber-blue" />,
    links: [
      { label: 'Launch Vision Lab', url: 'https://razeltech.github.io/divya-drusti/' }
    ]
  },
  {
    title: 'Photobooth Pro Studio',
    reason: 'Why it was built: Event photobooth and photo strip apps are usually filled with ads or force cloud uploads. Razel Tech engineered a 100% in-browser, privacy-first 35mm photobooth studio and PWA with zero cloud dependency.',
    icon: <Camera size={24} className="text-cyber-blue" />,
    links: [
      { label: 'Launch Photobooth', url: 'https://razeltech.github.io/PhotoboothPro/' }
    ]
  },
  {
    title: 'MediCorePro Clinical SaaS',
    reason: 'Why it was built: Private outpatient clinics struggle with complex enterprise software that requires IT staff. Razel Tech provided a streamlined, digital clinical management dashboard with dental odontograms, patient timelines, and billing analytics.',
    icon: <Activity size={24} className="text-cyber-green" />,
    links: [
      { label: 'Launch SaaS Dashboard', url: 'https://medi-core-pro.vercel.app/' }
    ]
  },
  {
    title: 'ContentHub Multi-Tenant Marketing OS',
    reason: 'Why it was built: Digital marketing teams lose time coordinating assets across disconnected tools. Razel Tech engineered a central multi-tenant workspace for scheduling, asset moderation, and workflow automation.',
    icon: <Cloud size={24} className="text-cyber-blue" />,
    links: [
      { label: 'Launch Marketing OS', url: 'https://contenthub-dashboarddemo.vercel.app/' }
    ]
  },
  {
    title: 'Showroom OS — Dealership CRM',
    reason: 'Why it was built: High-volume automotive showrooms need fast lead capture and real-time inventory matching. Razel Tech engineered an enterprise sales CRM for automotive dealerships with live revenue pipelines.',
    icon: <Workflow size={24} className="text-cyber-blue" />,
    links: [
      { label: 'Launch Showroom CRM', url: 'https://showroomos.vercel.app/' }
    ]
  },
  {
    title: 'TeamFlow — Agile Workstream Platform',
    reason: 'Why it was built: Engineering teams require low-latency coordination without bloated project management suites. TeamFlow provides real-time sprint tracking and workload telemetry.',
    icon: <Layers size={24} className="text-cyber-blue" />,
    links: [
      { label: 'Launch TeamFlow', url: 'https://teamflow-rt.vercel.app/' }
    ]
  },
  {
    title: 'MotoLog — Fleet Telemetry Platform',
    reason: 'Why it was built: Vehicle fleet tracking often requires proprietary GPS hardware. MotoLog enables progressive logging of service schedules, fuel consumption, and operational cost metrics.',
    icon: <Zap size={24} className="text-cyber-green" />,
    links: [
      { label: 'Launch Fleet App', url: 'https://motologger.vercel.app/' }
    ]
  },
  {
    title: 'com.razeltech.webrtc — Unity WebRTC Networking',
    reason: 'Why it was built: Real-time Unity 3D simulations and multiplayer applications need reliable peer-to-peer data and media transport without heavy third-party lock-in. Razel Tech built a dedicated Unity WebRTC package for low-latency networked simulation and multi-user sessions.',
    icon: <Network size={24} className="text-cyber-blue" />,
    links: [
      { label: 'View GitHub Package', url: 'https://github.com/razeltech/com.razeltech.webrtc' }
    ]
  },
  {
    title: 'OpenCam — Wireless WebRTC Virtual Camera',
    reason: 'Why it was built: Video teams and remote engineers often lack a dedicated webcam or want to use mobile optics without proprietary drivers or cloud relays. OpenCam turns Android, iPhone, and iPad browsers into a low-latency wireless WebRTC webcam and native Windows Virtual Camera over local Wi-Fi.',
    icon: <Camera size={24} className="text-cyber-blue" />,
    links: [
      { label: 'View GitHub Repo', url: 'https://github.com/razeltech/opencam' }
    ]
  },
  {
    title: 'MyRemote — Consent-First Windows Remote Desktop',
    reason: 'Why it was built: Remote support tools are often bloated, subscription-gated, or opaque about session access. Built with .NET 9 and WPF, MyRemote delivers fast, open-source, consent-first Windows-to-Windows remote desktop control.',
    icon: <Terminal size={24} className="text-cyber-green" />,
    links: [
      { label: 'View GitHub Repo', url: 'https://github.com/razeltech/myremote' }
    ]
  },
  {
    title: 'CityBuilder 3D — Cooperative Multiplayer WebGL',
    reason: 'Why it was built: Browser city builders are usually single-player or require centralized game servers. Razel Tech engineered a 1–4 player cooperative 3D city builder using Three.js WebGL and PeerJS WebRTC with street-level 1st/3rd person exploration.',
    icon: <Box size={24} className="text-cyber-blue" />,
    links: [
      { label: 'Launch CityBuilder 3D', url: 'https://razeltech.github.io/citybuilder3d/' }
    ]
  },
  {
    title: 'EduRAG & athena-RAG — Retrieval-Augmented Generation',
    reason: 'Why it was built: Educational and technical teams need grounded answers from their own documents rather than generic model guesses. Razel Tech built EduRAG and athena-RAG to deliver structured document retrieval and citation-backed knowledge workflows.',
    icon: <Code2 size={24} className="text-cyber-green" />,
    links: [
      { label: 'EduRAG Repo', url: 'https://github.com/razeltech/EduRAG' },
      { label: 'athena-RAG Repo', url: 'https://github.com/razeltech/athena-RAG' }
    ]
  },
  {
    title: 'InvoiceVault GST Ledger Engine',
    reason: 'Why it was built: SMBs need reliable, air-gapped billing without recurring cloud fees. InvoiceVault acts as a private mini-ERP with direct GST ledgers (GSTR-1, 3B) and Excel exports straight from client-side storage.',
    icon: <Terminal size={24} className="text-white" />,
    links: [
      { label: 'Launch Billing Engine', url: 'https://razeltech.github.io/InvoiceVaultDemo/' }
    ]
  },
  {
    title: 'Practice Hub — CA & Tax Consultant Practice Management',
    reason: 'Why it was built: Small CA practices chase documents, fees and deadlines from memory, WhatsApp and Excel. Practice Hub turns the client list into a daily to-do list with WhatsApp reminders already written in English, Hindi or Telugu, a filing tracker, and GST invoices with UPI QR, all offline with data kept on the device.',
    icon: <Terminal size={24} className="text-cyber-green" />,
    links: [
      { label: 'Open Practice Hub', url: 'https://razeltech.github.io/ca-erp/' }
    ]
  }
];

const techIcons = [
  { id: 'unity', name: 'Unity 3D', icon: 'https://img.icons8.com/ios-filled/50/00f3ff/unity.png', desc: 'Core real-time engine for simulation & rendering.' },
  { id: 'sim', name: 'Simulations', icon: 'https://img.icons8.com/ios-filled/50/00f3ff/virtual-machine.png', desc: 'Defense-grade physics & multi-agent systems.' },
  { id: 'vr', name: 'AR / VR', icon: 'https://img.icons8.com/ios-filled/50/00f3ff/virtual-reality.png', desc: 'Immersive spatial computing interfaces.' },
  { id: 'bim', name: 'Digital Twins', icon: 'https://img.icons8.com/ios-filled/50/00f3ff/blueprint.png', desc: 'BIM/IFC data visualization & facility management.' },
  { id: 'saas', name: 'SaaS Products', icon: 'https://img.icons8.com/ios-filled/50/00f3ff/cloud-sync.png', desc: 'Scalable cloud dashboards & business logic.' },
];

const Solutions = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          const yOffset = -120; // Account for fixed header
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }, 300); // Wait for Framer Motion to render the grid
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.hash, location.pathname]);

  const containerVars = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 pb-32">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center mb-20 max-w-4xl mx-auto">
        <div className="inline-flex items-center space-x-2 text-cyber-green text-[10px] font-bold tracking-[0.2em] mb-6 uppercase border border-cyber-green/30 bg-cyber-green/5 px-4 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse"></span>
          <span>Enterprise Capabilities</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black italic uppercase text-white mb-6">
          Architecting <span className="text-cyber-blue">Business Systems</span>
        </h1>
        <p className="text-cyber-blue/70 text-lg md:text-xl leading-relaxed">
          Razel Tech does not sell templates. Razel Tech delivers highly customized software architecture tailored to complex industrial, defense, and enterprise workflows. Below are the four core pillars of the firm's technical capabilities.
        </p>
      </motion.div>

      {/* Tech Stack Bar */}
      <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-20 pb-20 border-b border-cyber-blue/10 text-center">
        <div className="text-[10px] font-black text-cyber-blue/40 tracking-[0.3em] uppercase mb-12">Core Technology Stack</div>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {techIcons.map((tech) => (
            <div key={tech.id} className="flex flex-col items-center w-24 group relative">
              <div className="w-16 h-16 rounded-full border border-cyber-blue/20 bg-black/40 flex items-center justify-center mb-4 group-hover:border-cyber-blue group-hover:bg-cyber-blue/10 transition-all cursor-crosshair">
                <img src={tech.icon} alt={tech.name} className="w-8 h-8 opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all filter group-hover:brightness-0 group-hover:invert group-hover:sepia group-hover:hue-rotate-[140deg] group-hover:saturate-[500%]" style={tech.id === 'unity' ? {} : {filter: "brightness(0) saturate(100%) invert(84%) sepia(50%) saturate(4176%) hue-rotate(143deg) brightness(101%) contrast(106%)"}} />
              </div>
              <span className="text-[9px] font-bold uppercase tracking-widest text-cyber-blue/60 group-hover:text-cyber-blue transition-colors mb-2">{tech.name}</span>
              <span className="absolute top-[80px] w-48 text-[8px] font-mono text-cyber-blue/50 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 border border-cyber-blue/30 p-2 rounded z-20 pointer-events-none shadow-[0_0_15px_rgba(0,243,255,0.2)]">
                {tech.desc}
              </span>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.div variants={containerVars} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Sim & Multiplayer */}
        <motion.div id="simulation" variants={itemVars} className="p-8 md:p-10 border border-cyber-blue/20 bg-black/40 rounded-xl hover:border-cyber-blue transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-cyber-blue/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-cyber-blue/10 transition-colors pointer-events-none"></div>
          <div className="bg-cyber-blue/10 w-16 h-16 rounded-lg flex items-center justify-center mb-8 group-hover:bg-cyber-blue border border-cyber-blue/30 group-hover:border-cyber-blue transition-all">
            <Network size={32} className="text-cyber-blue group-hover:text-black transition-colors" />
          </div>
          <h2 className="text-2xl font-black uppercase text-white mb-4">Defense-Grade Simulation</h2>
          <p className="text-cyber-blue/60 mb-6 leading-relaxed min-h-[100px]">
            Drawing from an extensive background in military-grade tactical simulators, Razel Tech builds highly robust networked environments. Whether it's complex HLA/RTI integrations using C++ or scalable multi-agent Unity systems, the firm engineers zero-latency synchronization.
          </p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center text-sm text-cyber-blue/80"><Zap size={14} className="text-cyber-green mr-3" /> Tactical Training Environments</li>
            <li className="flex items-center text-sm text-cyber-blue/80"><Zap size={14} className="text-cyber-green mr-3" /> 6DOF Motion Platform Integration</li>
            <li className="flex items-center text-sm text-cyber-blue/80"><Zap size={14} className="text-cyber-green mr-3" /> Real-time Physics Replication</li>
          </ul>
        </motion.div>

        {/* Enterprise SaaS */}
        <motion.div id="saas" variants={itemVars} className="p-8 md:p-10 border border-cyber-blue/20 bg-black/40 rounded-xl hover:border-cyber-blue transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-cyber-blue/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-cyber-blue/10 transition-colors pointer-events-none"></div>
          <div className="bg-cyber-blue/10 w-16 h-16 rounded-lg flex items-center justify-center mb-8 group-hover:bg-cyber-blue border border-cyber-blue/30 group-hover:border-cyber-blue transition-all">
            <Cloud size={32} className="text-cyber-blue group-hover:text-black transition-colors" />
          </div>
          <h2 className="text-2xl font-black uppercase text-white mb-4">Zero-Bloat Enterprise SaaS</h2>
          <p className="text-cyber-blue/60 mb-6 leading-relaxed min-h-[100px]">
            Razel Tech rejects the industry standard of bloated retainers and slow dashboards. The firm engineers lean, high-performance React and Node.js applications, local IndexedDB offline CRMs, and complex billing systems that integrate directly into actual business logic.
          </p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center text-sm text-cyber-blue/80"><Shield size={14} className="text-cyber-green mr-3" /> Secure Offline & Cloud Billing Systems</li>
            <li className="flex items-center text-sm text-cyber-blue/80"><Shield size={14} className="text-cyber-green mr-3" /> Automotive & Clinical CRM Platforms</li>
            <li className="flex items-center text-sm text-cyber-blue/80"><Shield size={14} className="text-cyber-green mr-3" /> Advanced Data Analytics Dashboards</li>
          </ul>
        </motion.div>

        {/* Spatial */}
        <motion.div id="spatial" variants={itemVars} className="p-8 md:p-10 border border-cyber-blue/20 bg-black/40 rounded-xl hover:border-cyber-blue transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-cyber-blue/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-cyber-blue/10 transition-colors pointer-events-none"></div>
          <div className="bg-cyber-blue/10 w-16 h-16 rounded-lg flex items-center justify-center mb-8 group-hover:bg-cyber-blue border border-cyber-blue/30 group-hover:border-cyber-blue transition-all">
            <Layers size={32} className="text-cyber-blue group-hover:text-black transition-colors" />
          </div>
          <h2 className="text-2xl font-black uppercase text-white mb-4">Digital Twins & Spatial Computing</h2>
          <p className="text-cyber-blue/60 mb-6 leading-relaxed min-h-[100px]">
            Elevating asset management. Razel Tech bridges the gap between physical and digital by engineering Unity WebGL, Three.js, and heavy BIM/IFC data directly into the browser, allowing stakeholders to interact with enterprise assets in real-time.
          </p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center text-sm text-cyber-blue/80"><Box size={14} className="text-cyber-green mr-3" /> Interactive Product Configurators</li>
            <li className="flex items-center text-sm text-cyber-blue/80"><Box size={14} className="text-cyber-green mr-3" /> Web-Based Augmented Reality</li>
            <li className="flex items-center text-sm text-cyber-blue/80"><Box size={14} className="text-cyber-green mr-3" /> Heavy BIM/IFC Data Rendering</li>
          </ul>
        </motion.div>

        {/* Architecture */}
        <motion.div id="architecture" variants={itemVars} className="p-8 md:p-10 border border-cyber-blue/20 bg-black/40 rounded-xl hover:border-cyber-blue transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-cyber-blue/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-cyber-blue/10 transition-colors pointer-events-none"></div>
          <div className="bg-cyber-blue/10 w-16 h-16 rounded-lg flex items-center justify-center mb-8 group-hover:bg-cyber-blue border border-cyber-blue/30 group-hover:border-cyber-blue transition-all">
            <Workflow size={32} className="text-cyber-blue group-hover:text-black transition-colors" />
          </div>
          <h2 className="text-2xl font-black uppercase text-white mb-4">Mission-Critical Architecture</h2>
          <p className="text-cyber-blue/60 mb-6 leading-relaxed min-h-[100px]">
            When off-the-shelf subscriptions fail to meet operational requirements, Razel Tech architects custom logic. The firm offers absolute technical leadership, end-to-end SQL/NoSQL database optimization, and legacy system modernization.
          </p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center text-sm text-cyber-blue/80"><Code2 size={14} className="text-cyber-green mr-3" /> React, Next.js, and Unity Integrations</li>
            <li className="flex items-center text-sm text-cyber-blue/80"><Code2 size={14} className="text-cyber-green mr-3" /> Database Schema Optimization</li>
            <li className="flex items-center text-sm text-cyber-blue/80"><Code2 size={14} className="text-cyber-green mr-3" /> Cross-Platform PWA Delivery</li>
          </ul>
        </motion.div>
      </motion.div>

      {/* Case Studies / App Philosophy Section */}
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mt-40 mb-20 text-center">
        <h2 className="text-3xl font-black uppercase text-white mb-6 border-b border-cyber-blue/20 inline-block pb-4">Architectural Rationale</h2>
        <p className="text-cyber-blue/70 max-w-2xl mx-auto mb-16">
          Razel Tech does not build software just to build it. The firm builds it to replace bloated, expensive, or outdated systems. Here are a few examples of exactly why these specific solutions were engineered.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {customApps.map((app, idx) => (
            <div key={idx} className="p-8 border border-cyber-blue/10 bg-black/40 rounded-xl hover:border-cyber-blue transition-all group flex flex-col h-full">
              <div className="w-12 h-12 rounded-lg bg-cyber-blue/5 border border-cyber-blue/20 flex items-center justify-center mb-6 group-hover:bg-cyber-blue/20 transition-all shrink-0">
                {app.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{app.title}</h3>
              <p className="text-sm text-cyber-blue/60 leading-relaxed group-hover:text-cyber-blue/80 transition-colors mb-6 flex-grow">
                {app.reason}
              </p>
              {app.links && app.links.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-auto pt-4 border-t border-cyber-blue/10">
                  {app.links.map((link, lidx) => (
                    <a key={lidx} href={link.url} target="_blank" rel="noopener noreferrer" className="text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 border border-cyber-blue/30 text-cyber-blue hover:bg-cyber-blue hover:text-black transition-all">
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-32 p-12 bg-cyber-blue/5 border border-cyber-blue/20 rounded-xl text-center">
        <h2 className="text-3xl font-black uppercase italic text-white mb-4">Ready to Build Your System?</h2>
        <p className="text-cyber-blue/70 max-w-2xl mx-auto mb-8">Stop adapting to bloatware. Let Razel Tech architect a solution that is as precise as your business demands.</p>
        <a href="mailto:razeltech.in@gmail.com" className="inline-block px-10 py-5 bg-cyber-blue text-black font-black uppercase tracking-[0.2em] hover:bg-white hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,243,255,0.3)]">
          INITIATE_CONTACT
        </a>
      </motion.div>
    </div>
  );
};

export default Solutions;
