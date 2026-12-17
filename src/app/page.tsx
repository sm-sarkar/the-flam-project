"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Instagram, Github, Linkedin, Mail, Sparkles } from "lucide-react";

const projects = [
  { number: "01", type: "RETRIEVAL · KNOWLEDGE", title: "A more useful way to talk to documents", description: "Exploring retrieval-augmented generation, embeddings and grounded answers.", status: "EXPLORING" },
  { number: "02", type: "AGENTIC SYSTEMS", title: "From prompts to purposeful agents", description: "Experiments with tool use, workflows and multi-step reasoning.", status: "IN PROGRESS" },
  { number: "03", type: "AI · RESEARCH", title: "Finding meaning between documents", description: "A continuing thread of work around document similarity and intelligent search.", status: "REVISITING" }
];

const folders = [
  { n: "01", title: "The AI Lab", sub: "Projects, prototypes & experiments", href: "#ai-lab" },
  { n: "02", title: "Content Archive", sub: "Reels, explainers & things worth sharing", href: "#content" },
  { n: "03", title: "Currently Exploring", sub: "What I'm learning and building now", href: "#now" },
  { n: "04", title: "Notes & Ideas", sub: "Thoughts from the learning process", href: "#notes" },
  { n: "05", title: "About", sub: "The person behind the projects", href: "#about" }
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <a className="wordmark" href="#top">SHIVAM SARKAR<span>®</span><small>THE FLAM PROJECT</small></a>
        <div className="nav-right"><a href="#studio">THE STUDIO</a><a href="#about">ABOUT</a><a className="nav-contact" href="#contact">LET&apos;S TALK <ArrowUpRight size={13}/></a></div>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-meta"><span><i className="live-dot"/> INDEPENDENT DIGITAL STUDIO</span><span>BASED IN INDIA · WORKING EVERYWHERE</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6}}>HELLO, WELCOME TO MY DIGITAL STUDIO.</motion.p>
            <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.1}}>Exploring AI.<br/><em>Building ideas.</em><br/>Creating what&apos;s next.</motion.h1>
            <motion.p className="hero-desc" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.8,delay:.35}}>A space for experiments, discoveries, technology and everything in between. I&apos;m Shivam — learning, building and sharing along the way.</motion.p>
            <motion.a className="pill-button" href="#studio" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.5}}>EXPLORE THE STUDIO <ArrowDownRight size={15}/></motion.a>
          </div>
          <motion.div className="artwork" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.2}}>
            <div className="art-label">FIG. 001 — A STUDY IN POSSIBILITY</div>
            <div className="orb orb-one"/><div className="orb orb-two"/><div className="orb-core"/>
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
            <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span>
            <div className="art-bottom"><span>HUMAN CURIOSITY</span><span>×</span><span>MACHINE INTELLIGENCE</span></div>
            <div className="art-index">FL—001</div>
          </motion.div>
        </div>
        <div className="hero-foot"><span>SCROLL TO EXPLORE</span><span>FIND. LEARN. APPLY. MAKE.</span><span>↓</span></div>
      </section>

      <section className="work-section section shell" id="ai-lab">
        <div className="section-head"><div><p className="eyebrow">A FEW THINGS FROM MY DESK</p><h2>Curiosity, <em>in progress.</em></h2></div><a className="text-link" href="#studio">VIEW THE STUDIO <ArrowUpRight size={14}/></a></div>
        <div className="project-grid">
          {projects.map((p) => <article className="project-card" key={p.number}>
            <div className="project-visual"><span className="project-number">{p.number} / 03</span><div className={`visual-mark mark-${p.number}`}><span/><span/><span/></div><span className="project-status">{p.status}</span></div>
            <p className="eyebrow">{p.type}</p><h3>{p.title}</h3><p className="project-desc">{p.description}</p>
          </article>)}
        </div>
      </section>

      <section className="studio-section section shell" id="studio">
        <div className="section-head"><div><p className="eyebrow">TAKE A LOOK AROUND</p><h2>Pick a <em>folder.</em></h2></div><p className="section-note">A little order for a curious mind.<br/>Come explore what&apos;s on the desk.</p></div>
        <div className="folder-list">
          {folders.map(f => <a className="folder-row" href={f.href} key={f.n}><span className="folder-n">{f.n}</span><span className="folder-title">{f.title}</span><span className="folder-sub">{f.sub}</span><ArrowUpRight className="folder-arrow" size={19}/></a>)}
        </div>
      </section>

      <section className="now-section section shell" id="now">
        <div className="now-intro"><p className="eyebrow">A SMALL WINDOW INTO MY DESK</p><h2>Currently<br/><em>exploring.</em></h2><p className="now-copy">The best work often starts with following a question. Here&apos;s what has my attention right now.</p></div>
        <div className="now-board">
          <div className="now-item"><span>LEARNING</span><strong>Cloud AI & foundations</strong><small>Building a stronger base for applied AI.</small></div>
          <div className="now-item"><span>EXPLORING</span><strong>Agentic AI · LangGraph</strong><small>Understanding systems that can reason and act.</small></div>
          <div className="now-item"><span>BUILDING</span><strong>Useful AI applications</strong><small>Turning ideas into working prototypes.</small></div>
          <div className="now-stamp"><Sparkles size={18}/><span>ALWAYS A<br/>WORK IN<br/>PROGRESS</span></div>
        </div>
      </section>

      <section className="content-section section shell" id="content">
        <div className="content-top"><div><p className="eyebrow">THINGS I'VE PUT OUT INTO THE WORLD</p><h2>Ideas worth <em>sharing.</em></h2></div><a className="text-link" href="https://www.instagram.com/theflamproject/" target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={14}/></a></div>
        <div className="content-placeholder"><div className="content-symbol">f.</div><div><p className="eyebrow">THE CONTENT ARCHIVE IS TAKING SHAPE</p><h3>Good ideas deserve<br/>a place to live.</h3><p>Short explainers, experiments and notes from the journey will find their way here.</p></div><a className="pill-button dark-pill" href="https://www.instagram.com/theflamproject/" target="_blank" rel="noreferrer">FOLLOW THE JOURNEY <ArrowUpRight size={14}/></a></div>
      </section>

      <section className="quote-section shell" id="notes"><p className="eyebrow">A NOTE TO SELF</p><blockquote>“Curiosity starts with a question.<br/><em>Creation begins when you act on it.</em>”</blockquote><div className="flam-lockup"><span>THE</span><strong>FLAM</strong><span>PROJECT.</span><small>FIND. LEARN. APPLY. MAKE.</small></div></section>

      <section className="about-section section shell" id="about">
        <div className="about-art"><div className="portrait-abstract"><div className="portrait-ring"/><div className="portrait-shape"/><span>STUDY Nº 002</span><small>A WORK IN PROGRESS</small></div></div>
        <div className="about-copy"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Hey, I&apos;m <em>Shivam.</em></h2><p>I work at the intersection of technology, curiosity and creativity. With a background in Computer Science and AI, I&apos;m exploring how Generative AI, intelligent systems and thoughtful engineering can turn interesting ideas into useful things.</p><p>This space is my open notebook — a place to learn out loud, share experiments and make things that matter.</p><a className="text-link" href="mailto:hello@theflamproject.com">A LITTLE MORE ABOUT ME <ArrowUpRight size={14}/></a></div>
      </section>

      <section className="contact-section shell" id="contact"><p className="eyebrow">HAVE SOMETHING INTERESTING IN MIND?</p><h2>Let's make<br/><em>something matter.</em></h2><a className="contact-link" href="mailto:hello@theflamproject.com">START A CONVERSATION <ArrowUpRight size={17}/></a></section>

      <footer className="footer shell"><a className="wordmark" href="#top">SHIVAM SARKAR<span>®</span><small>THE FLAM PROJECT</small></a><div className="footer-social"><a href="https://www.instagram.com/theflamproject/" target="_blank" rel="noreferrer"><Instagram size={16}/> INSTAGRAM</a><a href="https://www.linkedin.com/in/shivamsarkar/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN</a><a href="https://github.com/sm-sarkar/the-flam-project" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB</a><a href="mailto:smsarkar2018@gmail.com"><Mail size={16}/> EMAIL</a></div><span className="copyright">© {new Date().getFullYear()} SHIVAM SARKAR · MADE WITH CURIOSITY.</span></footer>
    </main>
  );
}
