"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  Radar,
  Cloud,
  ChevronRight,
  Activity,
  PhoneCall,
} from "lucide-react";

export default function Home() {
  const services = [
    {
      title: "Penetration Testing",
      icon: Shield,
      desc: "Advanced offensive security testing against real-world attack vectors.",
    },
    {
      title: "24/7 SOC Monitoring",
      icon: Radar,
      desc: "Continuous managed detection and response operations.",
    },
    {
      title: "Cloud Security",
      icon: Cloud,
      desc: "AWS, Azure, Kubernetes, and container security hardening.",
    },
    {
      title: "Compliance Operations",
      icon: Lock,
      desc: "CMMC, GDPR, HIPAA, ISO 27001, and SOC 2 readiness.",
    },
  ];

  const threats = [
    "CRITICAL — CVE-2026-4412 exploitation attempts detected",
    "HIGH — Ransomware beacon traffic blocked",
    "HIGH — Credential stuffing activity mitigated",
    "MEDIUM — Reconnaissance scanning identified",
  ];

  return (
    <main className="bg-[#07111f] text-white overflow-hidden scroll-smooth">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black tracking-wide">
              ZEGE ETHICAL
            </h1>

            <p className="text-xs text-cyan-400 tracking-[0.35em]">
              CYBER SECURITY
            </p>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-sm text-gray-300">
            <a href="#" className="hover:text-cyan-400 transition">
              Home
            </a>

            <a href="#services" className="hover:text-cyan-400 transition">
              Services
            </a>

            <a href="#threats" className="hover:text-cyan-400 transition">
              Threat Intel
            </a>

            <a href="#metrics" className="hover:text-cyan-400 transition">
              Metrics
            </a>

            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="hidden md:flex items-center gap-2 bg-cyan-400 text-black px-5 py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            Request Consultation
            <ChevronRight size={18} />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-32 border-b border-cyan-500/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,212,255,0.15),transparent_55%)]" />

        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(0,212,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.2)_1px,transparent_1px)] bg-[size:80px_80px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center"
        >
          <div>
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-300 mb-8">
              <Activity size={18} />
              Enterprise Threat Monitoring Active
            </div>

            <h2 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              Sleep soundly.
              <br />
              <span className="text-cyan-400">We watch.</span>
            </h2>

            <p className="text-gray-400 text-lg md:text-xl leading-9 max-w-2xl mb-10">
              Enterprise-grade penetration testing, managed SOC operations,
              cloud defense, compliance services, and incident response
              engineered for organizations that cannot afford compromise.
            </p>

            <div className="flex flex-col md:flex-row gap-5">
              <a
                href="#contact"
                className="bg-cyan-400 text-black px-8 py-5 rounded-2xl font-bold hover:scale-105 transition shadow-2xl shadow-cyan-500/20 text-center"
              >
                Request Security Assessment
              </a>

              <a
                href="#services"
                className="border border-cyan-400/30 px-8 py-5 rounded-2xl font-bold hover:bg-cyan-400 hover:text-black transition text-center"
              >
                View Case Studies
              </a>
            </div>
          </div>

          {/* DASHBOARD */}
          <motion.div
            id="threats"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="bg-black/60 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-xl shadow-2xl shadow-cyan-500/10"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold">
                  Threat Intelligence
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  Global Security Telemetry
                </p>
              </div>

              <div className="w-4 h-4 rounded-full bg-green-400 animate-pulse" />
            </div>

            <div className="space-y-4 font-mono text-sm">
              {threats.map((threat, index) => (
                <div
                  key={index}
                  className="border border-cyan-500/10 bg-[#091220] rounded-2xl p-4 text-gray-300"
                >
                  {threat}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black mb-6">
              Enterprise Security Services
            </h2>

            <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-8">
              Offensive security, cloud protection, real-time monitoring,
              compliance operations, and incident response for enterprise
              environments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  className="bg-[#0d1727] border border-cyan-500/10 rounded-3xl p-8 hover:border-cyan-400/30 transition"
                >
                  <div className="w-16 h-16 rounded-2xl bg-cyan-400/10 flex items-center justify-center mb-6">
                    <Icon size={32} className="text-cyan-400" />
                  </div>

                  <h3 className="text-2xl font-bold mb-5">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 leading-8 mb-6">
                    {service.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section
        id="metrics"
        className="py-24 px-6 bg-[#050d18] border-y border-cyan-500/10"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-[#0d1727] rounded-3xl p-10 border border-cyan-500/10">
            <h3 className="text-5xl font-black text-cyan-400 mb-4">
              99.9%
            </h3>
            <p className="text-gray-400">
              Threat Detection Accuracy
            </p>
          </div>

          <div className="bg-[#0d1727] rounded-3xl p-10 border border-cyan-500/10">
            <h3 className="text-5xl font-black text-cyan-400 mb-4">
              24/7
            </h3>
            <p className="text-gray-400">
              SOC Monitoring Operations
            </p>
          </div>

          <div className="bg-[#0d1727] rounded-3xl p-10 border border-cyan-500/10">
            <h3 className="text-5xl font-black text-cyan-400 mb-4">
              500+
            </h3>
            <p className="text-gray-400">
              Security Assessments Completed
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-28 px-6 bg-[#050d18]"
      >
        <div className="max-w-4xl mx-auto bg-[#0d1727] border border-cyan-500/10 rounded-[32px] p-10 md:p-16">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black mb-6">
              Request Enterprise Consultation
            </h2>

            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-8">
              Speak directly with our security analysts.
            </p>
          </div>

          <form
            action="https://formspree.io/f/xkoeaqnb"
            method="POST"
            className="grid md:grid-cols-2 gap-6"
          >
            <input
              type="text"
              name="company"
              placeholder="Company Name"
              required
              className="bg-[#081120] border border-cyan-500/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-cyan-400"
            />

            <input
              type="email"
              name="email"
              placeholder="Business Email"
              required
              className="bg-[#081120] border border-cyan-500/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-cyan-400"
            />

            <textarea
              name="message"
              rows={5}
              placeholder="Describe your security requirements"
              required
              className="md:col-span-2 bg-[#081120] border border-cyan-500/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-cyan-400"
            />

            <button
              type="submit"
              className="md:col-span-2 bg-cyan-400 text-black py-5 rounded-2xl font-black text-lg hover:scale-[1.02] transition flex items-center justify-center gap-3"
            >
              <PhoneCall size={22} />
              Submit Secure Request
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-cyan-500/10 bg-black py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-black text-xl">
              ZEGE ETHICAL CYBER SECURITY
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Enterprise Cyber Defense & Threat Intelligence
            </p>
          </div>

          <div className="text-center md:text-right text-gray-500 text-sm leading-7">
            <p>
              © 2026 ZEGE ETHICAL CYBER SECURITY. All Rights Reserved.
            </p>

            <p>
              Privacy Policy • Terms of Service • security.txt
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}