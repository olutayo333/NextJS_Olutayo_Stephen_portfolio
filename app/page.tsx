'use client'

import Image from "next/image";
import { FaAngular, FaBootstrap, FaGithub, FaHtml5, FaLaravel, FaPhoneVolume, FaWordpress } from "react-icons/fa";
import { SiCss3, SiDart, SiPhp, SiTypescript } from "react-icons/si";
import { TbBrandJavascript, TbBrandMysql, TbBrandReactNative } from "react-icons/tb";
import { RiNextjsFill, RiNodejsLine, RiReactjsLine, RiTailwindCssFill, RiVuejsFill } from "react-icons/ri";
import { FaFacebook, FaFlutter, FaGithubAlt, FaLinkedin, FaSquareXTwitter } from "react-icons/fa6";
import { MdMarkEmailUnread } from "react-icons/md";
import Link from "next/link";
import { IoLogoFirebase, IoLogoWhatsapp } from "react-icons/io5";
import { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);
  return (
    <div className="bg-[#0D1321] text-white min-h-screen">
      {/* SECTION 1 */}
      <section className=" mx-auto md:px-15 px-5 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Side */}
        <div className="md:w-2/3 w-full space-y-8 text-center md:text-left" data-aos="fade-right">
          <p className="text-2xl lg:text-5xl font-bold lg:leading-snug text-slate-100">
            Crafting Modern, Scalable, Responsive, and High Performing<br className="hidden md:block" />
            <span className="ml-1">Web & Native Applications.</span>
          </p>
          <a
            href='https://docs.google.com/document/d/14rsRJHg61w0CfOcSs6irjDN4I8UvifWY'
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1E40AF] text-white font-semibold transition duration-300"
          >
            View My Resume
          </a>
        </div>

        {/* Right Side */}
        <div className="md:w-1/3 w-full flex justify-center md:justify-end" data-aos="fade-left" data-aos-delay="200">
          <Image
            src="/assets/profilepics.png"
            alt="Stephen Ayanrinde"
            width={400}
            height={400}
            className="rounded-bl-2xl rounded-tl-[50px] rounded-br-[60px] object-cover shadow-2xl bg-[#141d32]"
            priority
          />
        </div>
      </section>

      {/* SECTION 2 */}
      <section className=" mx-auto md:px-15 px-5 py-10">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
          {/* About Me */}
          <div className="md:w-1/2 space-y-2" data-aos="fade-up">
            <h2 className="text-3xl font-bold text-slate-100">About Me</h2>
            <h3 className="text-xl font-semibold text-slate-200">Software Engineer</h3>
            <p className="text-slate-400 leading-relaxed">
              I am a highly skilled, resourceful, and quality-driven Full Stack Software Engineer with strong proficiency in both web and native application development. I have worked extensively on multiple real-world, production-level projects, gaining solid hands-on experience across the full software development lifecycle.
              <br /><br />
              I am well-versed in modern frontend and backend technologies, with a strong focus on building scalable, efficient, and maintainable solutions. My experience spans collaborating with cross-functional teams in professional environments, translating business requirements into technical solutions, and delivering high-quality software that meets industry standards.
              <br /><br />
              I am a clear communicator, effective team player, and practical problem-solver with a strong commitment to continuous learning and adaptability in fast-paced, evolving environments. I am passionate about contributing my technical expertise to a corporate team of professionals working collectively toward impactful and measurable goals.
            </p>
          </div>

          {/* Skills */}
          <div className="md:w-1/2" data-aos="fade-up" data-aos-delay="200">
            <h2 className="text-3xl font-bold text-slate-100 mb-6">Skills</h2>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-4">
              <div title="React Native" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="50">
                <TbBrandReactNative className="w-6 h-6 text-[#61DAFB] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">React Native</span>
              </div>
              <div title="Next.js" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="100">
                <RiNextjsFill className="w-6 h-6 text-white group-hover:text-[#38BDF8] transition-colors duration-300" />
                <span className="text-xs text-white mt-2">Next.js</span>
              </div>
              <div title="Flutter" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="150">
                <FaFlutter className="w-6 h-6 text-[#02569B] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">Flutter</span>
              </div>
              <div title="Vue.js" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="200">
                <RiVuejsFill className="w-6 h-6 text-[#42b883] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">Vue.js</span>
              </div>
              <div title="React JS" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="250">
                <RiReactjsLine className="w-6 h-6 text-[#38BDF8] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">React JS</span>
              </div>
              <div title="Angular" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="50">
                <FaAngular className="w-6 h-6 text-[#DD0031] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">Angular</span>
              </div>
              <div title="Laravel" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="100">
                <FaLaravel className="w-6 h-6 text-[#FF2D20] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">Laravel</span>
              </div>
              <div title="Node.js" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="150">
                <RiNodejsLine className="w-6 h-6 text-[#68A063] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">Node.js</span>
              </div>
              <div title="Tailwind" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="200">
                <RiTailwindCssFill className="w-6 h-6 text-[#38BDF8] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">Tailwind</span>
              </div>
              <div title="Bootstrap" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="250">
                <FaBootstrap className="w-6 h-6 text-[#7952B3] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">Bootstrap</span>
              </div>
              <div title="PHP" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="50">
                <SiPhp className="w-6 h-6 text-[#777BB4] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">PHP</span>
              </div>
              <div title="Firebase" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="100">
                <IoLogoFirebase className="w-6 h-6 text-[#FFCA28] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">Firebase</span>
              </div>
              <div title="MYSQL" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="150">
                <TbBrandMysql className="w-6 h-6 text-[#f16529] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">MySQL</span>
              </div>
              <div title="Dart" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="200">
                <SiDart className="w-6 h-6 text-[#0175C2] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">Dart</span>
              </div>
              <div title="GitHub" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="250">
                <FaGithub className="w-6 h-6 text-white group-hover:text-[#f7df1e] transition-colors duration-300" />
                <span className="text-xs text-white mt-2">GitHub</span>
              </div>
              <div title="TypeScript" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="50">
                <SiTypescript className="w-6 h-6 text-[#3178C6] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">TypeScript</span>
              </div>
              <div title="JavaScript" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="100">
                <TbBrandJavascript className="w-6 h-6 text-[#f7df1e] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">JavaScript</span>
              </div>
              <div title="WordPress" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="150">
                <FaWordpress className="w-6 h-6 text-[#21759B] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">WordPress</span>
              </div>
              <div title="CSS" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="200">
                <SiCss3 className="w-6 h-6 text-[#264de4] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">CSS</span>
              </div>
              <div title="HTML" className="bg-[#141d32] hover:bg-[#1f2a40] p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:shadow-md" data-aos="zoom-in" data-aos-delay="250">
                <FaHtml5 className="w-6 h-6 text-[#f16529] group-hover:text-white transition-colors duration-300" />
                <span className="text-xs text-white mt-2">HTML</span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 */}
      <section className=" mx-auto lg:px-10 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="md:w-3/4 w-full pr-6 border-r-1 text-slate-600">
          <h2 className="text-4xl font-bold text-slate-100 mb-6 ms-4" data-aos="fade-up">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a href="https://deskfront.com/" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="100">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/deskfront.png"
                  alt="Deskfront"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">Deskfront</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="Multi-tenant CRM platform to capture leads, talk to customers, and run campaigns in one place — featuring live chat, deals, automations, email inbox, bookings, invoices, and analytics."
                >
                  Multi-tenant CRM platform to capture leads, talk to customers, and run campaigns in one place with live chat, deals, automations, and analytics.
                </p>
                <small className="text-slate-300 ">
                  <p><b><u>Frontend:</u></b> React, Next JS, TypeScript, Tailwind CSS, Redux Toolkit, Axios, Socket.IO Client, Recharts</p>
                  <p><b><u>Backend:</u></b> Laravel, PHP, MySQL</p>
                </small>
              </div>
            </a>
            <div className="block" data-aos="fade-up" data-aos-delay="200">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 group">
                <a href="https://play.google.com/store/apps/details?id=com.dpanalytics.deskfront&hl=en" target="_blank" rel="noopener noreferrer" className="block">
                  <Image
                    src="/assets/deskfront_mobile.png"
                    alt="Deskfront Mobile App"
                    width={400}
                    height={200}
                    className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                  />
                  <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">Deskfront Mobile App</h3>
                </a>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="The mobile companion app for Deskfront CRM, allowing teams to capture leads, chat with customers in real time, and manage campaigns and deals on the go."
                >
                  The mobile companion app for Deskfront CRM, allowing teams to capture leads, chat with customers, and manage deals on the go.
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b> React Native, Expo</p>
                  <p><b><u>Backend:</u></b> Laravel, PHP, MySQL</p>
                  <p><b><u>Links:</u></b> <a href="https://play.google.com/store/apps/details?id=com.dpanalytics.deskfront&hl=en" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">Android</a> | <a href="https://apps.apple.com/us/app/deskfront/id6844023291" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">iOS</a></p>
                </small>
              </div>
            </div>
            <a href="https://nextiqs.com" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="300">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/nextiqs.png"
                  alt="Nextiqs Platform"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">Nextiqs Platform</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="An all-in-one event ticketing and space management platform featuring seat management, car park management, QR pass scanning, ticket upgrades, multi-date and recurring space bookings, blackout scheduling, and escrow payouts."
                >
                  An all-in-one event ticketing and space management platform featuring seat management, car park management, space bookings, QR passes, and full event operations.
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b> React, Next JS, TypeScript, Tailwind CSS, Recharts, Lucide Icons</p>
                  <p><b><u>Backend:</u></b> Next.js API Routes, Node.js, Supabase (PostgreSQL), Stripe, Paystack, Resend, ZeptoMail, Gemini AI, JWT</p>
                </small>
              </div>
            </a>
            <a href="https://app.personalbuildmanager.com" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="100">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="https://res.cloudinary.com/dfzlltckp/image/upload/v1783790891/brs/property-media/umgjcjlk8qahnezseupj.png"
                  alt="Personal Build Manager Web App"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">Personal Build Manager App</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="A comprehensive web application for managing personal builds and construction projects efficiently."
                >
                  A comprehensive web application for managing personal builds and construction projects efficiently.
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b> React, Next JS, Tailwind CSS</p>
                  <p><b><u>Backend:</u></b> Laravel, MySQL, PHP</p>
                </small>
              </div>
            </a>
            <a href="https://personalbuildmanager.com" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="200">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/personlabuildmanager.png"
                  alt="Personal Build Manager Landing Page"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">PBM Website</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="The official landing page for Personal Build Manager, showcasing features and services."
                >
                  The official Website for Personal Build Manager, showcasing features and services.
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b> Next JS, Tailwind CSS, TypeScript</p>
                </small>
              </div>
            </a>

            <a href="https://ngosupporthub.ng/" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="300">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/ngohub.png"
                  alt="NGO Support Hub Website"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">NGO Support Hub</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="A dedicated platform providing support, resources, and digital solutions for Non-Governmental Organizations."
                >
                  A dedicated platform providing support, resources, and digital solutions for Non-Governmental Organizations.
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b> React, Next JS, Tailwind CSS</p>
                </small>
              </div>
            </a>

            <a href="https://play.google.com/store/apps/details?id=com.sevenstar.plcap" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="400">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/PLRCAP-Mobile.png"
                  alt="PLRCAP Mobile App"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">PLRCAP Mobile App</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="PLRCAP is a dedicated ecosystem designed to bring NGOs and professional experts together in one secure, collaborative space. Whether you're looking to share professional insights, join sector-specific forums, or stay updated on impact-driven events, this is your home for social change."
                >
                  PLRCAP is a dedicated ecosystem designed to bring NGOs and professional experts together in one secure, collaborative space. Whether you're looking to share professional insights, join sector-specific forums, or stay updated on impact-driven events, this is your home for social change.
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b> React Native, Expo</p>
                  <p><b><u>Links:</u></b> <a href="https://play.google.com/store/apps/details?id=com.sevenstar.plcap" className="text-blue-400 hover:underline" target="_blank" rel="noreferrer">Android</a> | <a href="https://apps.apple.com/us/app/plrcap-ngo-hub/id6771758484?l=zh-Hans-CN&platform=ipad" className="text-blue-400 hover:underline" target="_blank" rel="noreferrer">iOS</a></p>
                </small>
              </div>
            </a>

            <a href="https://feokservices.com/" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="100">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/Feok.png"
                  alt="FEOK Services Official Website"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">FEOK Official Website</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="FEOK is a leading logistics solutions provider, specializing in vessel and cargo coordination, customs clearance, port agency services, inland haulage, warehousing, and procurement support."
                >
                  FEOK is a leading logistics solutions provider, specializing in vessel and cargo coordination, customs clearance, port agency services, inland haulage, warehousing, and procurement support.
                </p>
                <small className="text-slate-300 ">
                  <p><b><u>Frontend:</u></b> Wordpress, CSS, HTML, Javascript</p>
                  {/* <p><b><u>Backend:</u></b> Laravel, MySQL, Cloudinary, DeepSeek OpenAI, Mailtrap, VPS</p> */}
                </small>
              </div>
            </a>
            <a href="https://app.cargostation.com/" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="200">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/maincargostation.PNG"
                  alt="Cargo Station"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">CargoStation</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="A logistics solution that streamlines global freight forwarding, ensuring efficient transport from suppliers to customers."
                >
                  A logistics solution that streamlines global freight forwarding, ensuring efficient transport from suppliers to customers.
                </p>
                <small className="text-slate-300 ">
                  <p><b><u>Frontend:</u></b> React JS, Next JS, Tailwind, Redux, RTK Query, Lucid Icons, React Icons</p>
                  <p><b><u>Backend:</u></b> Laravel, MySQL, Cloudinary, DeepSeek OpenAI, Mailtrap, VPS</p>
                </small>
              </div>
            </a>
            <a href="https://emraaysolutions.com/" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="100">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/emraay.PNG"
                  alt="Emraay Website"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">Emraay Solutions Website</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="A modern business website showcasing Emraay’s IT services and digital solutions."
                >
                  A modern business website showcasing Emraay’s IT services and digital solutions.
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b>Wordpress, Javascript, PHP, HTML, CSS</p>
                </small>
              </div>
            </a>
            {/* <a href="#" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="200">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/riderapp.png"
                  alt="Dispatch Rider App"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">Dispatch Rider Mobile App</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="The Rider Mobile App provides riders with a secure login, real-time task management, optimized navigation, barcode scanning, proof of delivery, failed delivery workflows, earnings tracking, automated status updates via geofencing, and an SOS emergency alert system to streamline daily operations and ensure safety."
                >
                  The Rider Mobile App provides riders with a secure login, real-time task management, optimized navigation, barcode scanning, proof of delivery, failed delivery workflows, earnings tracking, automated status updates via geofencing, and an SOS emergency alert system to streamline daily operations and ensure safety.
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b> React Native, Redux, RTK Query, Firebase,</p>
                  <p><b><u>Backend:</u></b> Laravel, MySQL, Cloudinary, DeepSeek OpenAI, Mailtrap, VPS, Firebase</p>
                </small>
              </div>
            </a> */}
            <a href="https://dev.dpanalyticsolution.com/" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="300">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/bongs.png"
                  alt="Bongs ERP Software"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">Bongs ERP Software</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="A scalable web application for vessels and barges, designed to support operations across various fleet types, including offshore barges, vessels, rigs, and platforms."
                >
                  A scalable web application for vessels and barges, designed to support operations across various fleet types, including offshore barges, vessels, rigs, and platforms.
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b>Next Js, Redux, RTK Query, Tailwind, React Icons</p>
                  <p><b><u>Backend:</u></b> Laravel, MySQL, Cloudinary, Mailtrap, VPS, Firebase</p>
                </small>
              </div>
            </a>
            <a href="https://devmilex.cargostation.com/" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="100">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/cargostation.png"
                  alt="Cargo Station"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">Drovo Dispatch</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="A proprietary, end-to-end technology solution to manage the delivery of items from a brand's store directly to their end customers."
                >
                  A proprietary, end-to-end technology solution to manage the delivery of items from a brand's store directly to their end customers.
                </p>
                <small className="text-slate-300 ">
                  <p><b><u>Frontend:</u></b> React JS, Next JS, Tailwind, Redux, RTK Query, Lucid Icons, React Icons</p>
                  <p><b><u>Backend:</u></b> Laravel, MySQL, Cloudinary, DeepSeek OpenAI, Mailtrap, VPS</p>
                </small>
              </div>
            </a>
            <a href="https://dev-swiftwave.netlify.app" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="200">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/swiftwave2.png"
                  alt="Swiftwave"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">SwiftWave</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="Swiftwave Internship & Job Placement Platform(SwiftPlace)."
                >
                  Swiftwave Internship & Job Placement Platform(SwiftPlace).
                </p>
                <small className="text-slate-300 ">
                  <p><b><u>Frontend:</u></b>React, Next JS, Tailwind, Redux Toolkit, RTK Query, Lucid Icons, React Icons</p>
                  <p><b><u>Backend:</u></b> Laravel, MySQL, Cloudinary, Ollama, Mailtrap, VPS</p>
                </small>
              </div>
            </a>
            <a href="https://devrealestatelink.dpanalyticsolution.com/" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="300">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/realestate.png"
                  alt="Real Estate App"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">Real Estate App</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="An all-in-one real estate management platform that streamlines property listings, agent coordination, and owner interactions to drive seamless operations across the ecosystem."
                >
                  An all-in-one real estate management platform that streamlines property listings, agent coordination, and owner interactions to drive seamless operations across the ecosystem.
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b>React, Next JS, Tailwind, Redux, Zustand, RTK Query, Lucid Icons, React Icons</p>
                  <p><b><u>Backend:</u></b> Laravel, MySQL, Cloudinary,Mailtrap, VPS</p>
                </small>
              </div>
            </a>
            <a href="https://dpanalyticsolution.com/" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="100">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/dpAnalytics.png"
                  alt="DpAnalytics solutions Website"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">DpAnalytics Solutions Website</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="A Company website developed with React."
                >
                  A Company website developed with React.
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b>React, Javascript, HTML, CSS, Tailwind</p>
                </small>
              </div>
            </a>

            <a href="https://womenreform.ng/" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="300">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/womenreform.png"
                  alt="Women Reform Organization Website"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">Women Reform Organization Website</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="Company website developed with Content Management Sysytem (Wordpress)."
                >
                  Company website developed with Content Management Sysytem (Wordpress).
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b>Wordpress</p>
                </small>
              </div>
            </a>
            <a href="https://pyrafieldhomes.com.ng/" target="_blank" rel="noopener noreferrer" className="block" data-aos="fade-up" data-aos-delay="100">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/pyrafield.png"
                  alt="Pyrafield Homes Limited Website"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">Pyrafield Homes Website</h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2"
                  title="A Company website developed and managed with Content Management Sysytem (Wordpress)"
                >
                  A Company website developed and managed with Content Management Sysytem (Wordpress) .
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b>Wordpress</p>
                </small>
              </div>
            </a>
            <a href="https://dev.buildrentsell.com/" target="_blank" rel="noopener noreferrer" className="block " data-aos="fade-up" data-aos-delay="200">
              <div className="ms-2 md:ms-0 lg:h-[400px] flex flex-col justify-between bg-gradient-to-br from-[#1a2a44] to-[#141d32] px-2 py-3 rounded-lg shadow-lg hover:shadow-xl hover:from-[#1e3652] hover:to-[#1f2a40] transition-all duration-300 cursor-pointer group">
                <Image
                  src="/assets/buildrentsell.PNG"
                  alt="BuildRentSell Website"
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-48 object-cover p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-slate-200 mt-4 group-hover:text-white transition-colors duration-300">
                  BuildRentSell (BRS) Website
                </h3>
                <p className="text-slate-400 mt-2 lg:line-clamp-2 mb-2" title="">
                  A real estate platform designed to help users build, rent, and sell properties with ease and transparency.
                </p>
                <small className="text-slate-300">
                  <p><b><u>Frontend:</u></b>Next Js, React, JavaScript, Html, Css, Tailwind </p>
                </small>
              </div>
            </a>




          </div>
          <div className="col-span-1 md:col-span-3 mt-8 mb-4 flex justify-center">
            <a href="https://github.com/olutayo333" target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 bg-[#2563EB] hover:bg-[#1E40AF] text-white font-semibold rounded-lg transition duration-300 text-lg">
              🔗 See More Of My Projects
            </a>
          </div>
        </div>

        <div className="md:w-1/4 w-full">
          <div className="bg-gradient-to-br from-[#1E40AF] to-[#2563EB] p-8 rounded-lg shadow-2xl border-4 border-yellow-400 animate-pulse" data-aos="fade-left" data-aos-delay="200">
            <h2 className="text-4xl font-bold text-white mb-6 text-center">Contact Me</h2>
            <p className="text-white text-center mb-4">Get in touch for collaboration or inquiries!</p>
            <p className="text-white text-center">olutayostephen@gmail.com</p>
            <p className="text-white text-center">+234816360501</p>
            <div className="flex justify-center gap-4 mt-6">
              <button
                aria-label="Send me an email"
                title="Send me an email"
                className="flex items-center space-x-2 cursor-pointer transition duration-300 text-white hover:text-yellow-400"
                onClick={() => window.location.href = "mailto:olutayostephen@gmail.com"}
              >
                <MdMarkEmailUnread className="w-6 h-6" />
                <span className="sr-only">Send me an email</span>
              </button>
              <button
                aria-label="Call me"
                title="Call me"
                className="flex items-center space-x-2 cursor-pointer transition duration-300 text-white hover:text-yellow-400"
                onClick={() => window.location.href = "tel:+2348163960501"}
              >
                <FaPhoneVolume className="w-6 h-6" />
                <span className="sr-only">Phone</span>
              </button>
              <a
                href="https://wa.me/2348163960501"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="flex items-center space-x-2 cursor-pointer transition duration-300 text-white hover:text-yellow-400"
              >
                <IoLogoWhatsapp className="w-6 h-6" />
                <span className="sr-only">WhatsApp</span>
              </a>
              <a
                href="https://www.linkedin.com/in/ayanrinde-olutayo-stephen/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Linkedin"
                title="Linkedln"
                className="flex items-center space-x-2 cursor-pointer transition duration-300 text-white hover:text-yellow-400"
              >
                <FaLinkedin className="w-6 h-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href="https://github.com/olutayo333"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="flex items-center space-x-2 cursor-pointer transition duration-300 text-white hover:text-yellow-400"
              >
                <FaGithubAlt className="w-6 h-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://facebook.com/Iamolutayostephen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="flex items-center space-x-2 cursor-pointer transition duration-300 text-white hover:text-yellow-400"
              >
                <FaFacebook className="w-6 h-6" />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href="https://x.com/OlutayoStephen1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                title="X"
                className="flex items-center space-x-2 cursor-pointer transition duration-300 text-white hover:text-yellow-400"
              >
                <FaSquareXTwitter className="w-6 h-6" />
                <span className="sr-only">X</span>
              </a>
            </div>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="block mt-6 text-center">
              <span className="inline-block px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-[#0D1321] font-bold rounded-lg transition duration-300">View My Resume</span>
            </a>
          </div>
          <h2 className="text-4xl font-bold text-slate-100 mt-10 mb-6" data-aos="fade-up" data-aos-delay="300">Recommendations</h2>
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#1a2a44] to-[#141d32] p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay="100">
              <p className="text-slate-400 italic">"I highly recommend Olutayo Stephen as a skilled and dedicated web developer. His expertise in front-end and back-end technologies, attention to detail, and problem-solving abilities make him a valuable asset to any team. He is proactive, adaptable, and consistently deliver high-quality work. Any organization would benefit from his technical skills and collaborative mindset."</p>
              <p className="text-slate-200 mt-4 font-semibold">- Ogunlade Adebayo, Software Engineer at Folio</p>
            </div>
            <div className="bg-gradient-to-br from-[#1a2a44] to-[#141d32] p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay="200">
              <p className="text-slate-400 italic">"I have the privilege of working with Mr Stephen at CEPHAS ICT Hub, He is a talented, hardworking, and dedicated Software Engineer with both Front End and Back End knowledge and experience. He is highly recommended."</p>
              <p className="text-slate-200 mt-4 font-semibold">- Ilesanmi Adedayo John, Graduate Assistant at LampNetS</p>
            </div>
            <div className="bg-gradient-to-br from-[#1a2a44] to-[#141d32] p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay="300">
              <p className="text-slate-400 italic">"During the time we worked together, I have seen how dedicated he is towards his work and how skillfully he overcomes complex challenges that are essential to being a software engineer."</p>
              <p className="text-slate-200 mt-4 font-semibold">- Ademola Abdullahi, Software Instructor at Cephas Hub</p>
            </div>
            <div className="bg-gradient-to-br from-[#1a2a44] to-[#141d32] p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay="400">
              <p className="text-slate-400 italic">"He was a great resource for my company and my clients. He did great jobs on various projects. He helped increase the company sales and visibility on the internet through his Digital Marketing and Software Engineering skills. He worked tirelessly until goals and deadlines are met. He is always ready to learn and improve and welcomes feedback."</p>
              <p className="text-slate-200 mt-4 font-semibold">- Pyrafield Homes Limited</p>
            </div>
            <a href="https://www.linkedin.com/in/ayanrinde-olutayo-stephen/recommendations" target="_blank" rel="noopener noreferrer" className="block mt-6 text-center" data-aos="zoom-in" data-aos-delay="500">
              <span className="inline-block px-4 py-2 bg-[#2563EB] hover:bg-[#1E40AF] text-white font-semibold rounded-lg transition duration-300">See More Of My Recommendations</span>
            </a>
          </div>
        </div>

      </section>
    </div>
  );
}