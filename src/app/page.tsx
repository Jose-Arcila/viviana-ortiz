"use client";

import Image from "next/image";
import { HeartPulse, Clock, Shield, CheckCircle, Users, TrendingUp, Briefcase, Mail, Phone, MapPin, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { useState } from "react";
import { sendEmail } from "./actions";
const experiences = [
  {
    date: "Mar. 2026 - Actualidad",
    title: "Gestión Remota de Citas y Atención",
    company: "Doctor Hoy",
    location: "Trabajo Remoto",
    description: "Gestión de agendas, citas y seguimiento de usuarios por chat. Logré un incremento del 55% en la asistencia a consultas mediante seguimiento personalizado.",
    current: true,
  },
  {
    date: "Ene. 2025 - Dic. 2025",
    title: "Nutricionista P y M en puestos de salud",
    company: "ESE Hospital Local Zona Bananera",
    location: "Zona Bananera, Magdalena",
    description: "Atención nutricional y acompañamiento de usuarios en el marco de promoción y mantenimiento de la salud.",
  },
  {
    date: "May. 2024 - Dic. 2024",
    title: "Nutricionista - Equipos Básicos de Salud",
    company: "ESE Hospital Local Zona Bananera",
    location: "Zona Bananera, Magdalena",
    description: "Apoyo nutricional a equipos básicos de salud con enfoque comunitario y territorial.",
  },
  {
    date: "Oct. 2023 - Dic. 2023",
    title: "Nutricionista Departamental PIC",
    company: "ESE Hospital Local Zona Bananera",
    location: "Zona Bananera, Magdalena",
    description: "Participación en actividades de salud pública con enfoque preventivo, comunitario y de promoción de hábitos saludables.",
  },
  {
    date: "Mar. 2022 - Jul. 2023",
    title: "Nutricionista - Acompañamiento a la Integralidad",
    company: "Comfamiliar Atlántico",
    location: "Atlántico",
    description: "Acompañamiento personalizado en salud and bienestar dentro de programa de niñez y atención integral.",
  },
  {
    date: "Mar. 2021 - Mar. 2022",
    title: "Nutricionista - Supervisora",
    company: "Fundación Mujeres Gestoras Comunitarias",
    location: "Atlántico",
    description: "Supervisión técnica en CDI Mundo Feliz de la Primera Infancia. Seguimiento a procesos de nutrición.",
  },
  {
    date: "Ene. 2018 - Dic. 2020",
    title: "Nutricionista - Supervisora PI / Centro Zonal",
    company: "ICBF",
    location: "Atlántico",
    description: "Supervisión en programas de primera infancia y centros zonales, con enfoque de seguimiento técnico.",
  },
  {
    date: "Feb. 2017 - Ago. 2017",
    title: "Nutricionista Regional - Aseguramiento de la Calidad",
    company: "ICBF",
    location: "Atlántico",
    description: "Apoyo regional a procesos de aseguramiento de calidad dentro de programas institucionales.",
  },
  {
    date: "Jul. 2016 - Dic. 2016",
    title: "Nutricionista - Supervisora Centro Zonal",
    company: "ICBF",
    location: "Magdalena",
    description: "Supervisión y seguimiento técnico en programas de primera infancia en centro zonal.",
  },
  {
    date: "Mar. 2015 - Jul. 2016",
    title: "Nutricionista-Dietista - Centro Zonal Protección",
    company: "ICBF",
    location: "Chocó",
    description: "Atención y seguimiento nutricional en contexto de protección y población vulnerable.",
  },
  {
    date: "Sep. 2014 - Mar. 2015",
    title: "Nutricionista-Dietista - Servicios de alimentos",
    company: "Estrada Navarro S.A.S.",
    location: "Barranquilla",
    description: "Gestión nutricional en servicios de alimentación. Acompañamiento técnico a la operación.",
  },
  {
    date: "Sep. 2010 - Jul. 2014",
    title: "Nutricionista-Dietista - Servicio de alimentos",
    company: "Consorcio Gourmet Express",
    location: "Barranquilla",
    description: "Nutricionista-Dietista en servicio de alimentos institucional para Escuela de Policía.",
  },
  {
    date: "Jul. 2008 - Jul. 2010",
    title: "Nutricionista-Dietista - Servicios de alimentos",
    company: "Estrada Navarro S.A.S.",
    location: "Barranquilla",
    description: "Gestión nutricional en servicios de alimentación para varias empresas.",
  }
];

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const itemsPerPage = 3;

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  const totalPages = Math.ceil(experiences.length / itemsPerPage);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = experiences.slice(indexOfFirstItem, indexOfLastItem);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <span className="text-xl font-bold text-teal-600">Viviana Ortiz</span>
            <div className="flex items-center gap-8">
              <div className="hidden md:flex space-x-8">
                <a href="#about" onClick={(e) => scrollTo(e, "about")} className="text-slate-600 hover:text-teal-600 transition-colors">Sobre Mí</a>
                <a href="#competencies" onClick={(e) => scrollTo(e, "competencies")} className="text-slate-600 hover:text-teal-600 transition-colors">Competencias</a>
                <a href="#experience" onClick={(e) => scrollTo(e, "experience")} className="text-slate-600 hover:text-teal-600 transition-colors">Trayectoria</a>
                <a href="#contact" onClick={(e) => scrollTo(e, "contact")} className="text-slate-600 hover:text-teal-600 transition-colors">Contacto</a>
              </div>
              <a href="#contact" onClick={(e) => scrollTo(e, "contact")} className="bg-teal-600 text-white px-4 py-2 rounded-full font-medium hover:bg-teal-700 transition-colors">
                Contactar
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <span className="inline-block px-3 py-1 bg-teal-50 text-teal-700 text-sm font-medium rounded-full mb-6">
                Nutricionista-Dietista Senior
              </span>
              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6">
                Viviana Ortiz
              </h1>
              <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Líder en salud pública, gestión remota y primera infancia. Casi 19 años transformando la atención nutricional y optimizando procesos en salud.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <a href="#contact" onClick={(e) => scrollTo(e, "contact")} className="bg-teal-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-teal-700 transition-colors shadow-lg shadow-teal-900/10 text-center">
                  Contactar Conmigo
                </a>
                <a href="#experience" onClick={(e) => scrollTo(e, "experience")} className="bg-white text-slate-700 border border-slate-200 px-6 py-3 rounded-xl font-medium hover:bg-slate-50 transition-colors text-center">
                  Ver Trayectoria
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 mt-12 lg:mt-0 relative">
              <div className="aspect-square bg-gradient-to-br from-teal-100 to-rose-100 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200 relative">
                <img
                  src="/viviana.png"
                  alt="Viviana Ortiz"
                  className="object-cover"
                />
              </div>
              {/* Decorative float cards */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl shadow-slate-200 max-w-[200px]">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-teal-50 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Asistencia</p>
                    <p className="text-lg font-bold text-slate-900">+55%</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-xl shadow-slate-200 max-w-[200px]">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-rose-50 rounded-lg">
                    <HeartPulse className="w-5 h-5 text-rose-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Experiencia</p>
                    <p className="text-lg font-bold text-slate-900">~19 Años</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Sobre Mí</h2>
            <div className="w-16 h-1 bg-teal-600 mx-auto mb-6 rounded-full"></div>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Profesional en Nutrición y Dietética con amplia trayectoria en salud pública, primera infancia, protección y aseguramiento de calidad. Mi perfil combina la experiencia técnica en nutrición con una sólida capacidad de gestión operativa, seguimiento de usuarios y atención remota. He trabajado con entidades como ICBF, Hospitales locales y plataformas de salud digital, siempre orientada a resultados y a la mejora continua del servicio.
            </p>
            <a href="/CV_Viviana_Ortiz_Perfil_Senior_Remoto_2pag.docx" download className="inline-flex items-center gap-2 bg-teal-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-teal-700 transition-colors shadow-lg shadow-teal-900/10">
              <Download className="w-5 h-5" />
              Descargar CV
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Visión Integral</h3>
              <p className="text-slate-600">Combino la nutrición clínica con la gestión administrativa para lograr un impacto real en la salud de las poblaciones.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Adaptabilidad</h3>
              <p className="text-slate-600">Capacidad comprobada para trabajar en campo, oficina o en entornos remotos de alta exigencia.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Orientación a Calidad</h3>
              <p className="text-slate-600">Enfoque en el cumplimiento de estándares, supervisión técnica y optimización de procesos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Competencies */}
      <section id="competencies" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Competencias Clave</h2>
            <p className="text-lg text-slate-600">Áreas en las que aporto mayor valor y experiencia.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="p-3 bg-teal-50 rounded-xl inline-block mb-4">
                <HeartPulse className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Salud Pública</h3>
              <p className="text-sm text-slate-600">PIC, P y M, educación nutricional y trabajo con comunidades.</p>
            </div>
            {/* Card 2 */}
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="p-3 bg-teal-50 rounded-xl inline-block mb-4">
                <Clock className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Gestión Remota</h3>
              <p className="text-sm text-slate-600">Atención por chat, seguimiento de usuarios y gestión de agendas.</p>
            </div>
            {/* Card 3 */}
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="p-3 bg-teal-50 rounded-xl inline-block mb-4">
                <Shield className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Primera Infancia</h3>
              <p className="text-sm text-slate-600">Supervisión técnica en ICBF, CDI y programas de protección.</p>
            </div>
            {/* Card 4 */}
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="p-3 bg-teal-50 rounded-xl inline-block mb-4">
                <CheckCircle className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Calidad</h3>
              <p className="text-sm text-slate-600">Aseguramiento de calidad en servicios de alimentación y salud.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Trayectoria Profesional</h2>
            <p className="text-lg text-slate-600">Un recorrido por mi experiencia en el sector salud.</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {currentItems.map((item, index) => (
                <div key={index} className="relative pl-8 pb-8 border-l-2 border-slate-100 last:pb-0">
                  <div className={`absolute -left-[9px] top-0 w-4 h-4 ${item.current ? 'bg-teal-600' : 'bg-slate-300'} rounded-full border-4 border-white`}></div>
                  <span className={`text-sm font-medium ${item.current ? 'text-teal-600' : 'text-slate-500'}`}>{item.date}</span>
                  <h3 className="text-xl font-bold text-slate-900 mt-1">{item.title}</h3>
                  <p className="text-sm text-slate-500 mb-2">{item.company} | {item.location}</p>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-between items-center mt-12 pt-6 border-t border-slate-100">
              <button
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium transition-colors ${currentPage === 1 ? 'text-slate-300 bg-slate-50 cursor-not-allowed' : 'text-slate-600 hover:bg-slate-50 hover:text-teal-600'
                  }`}
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </button>
              <span className="text-sm text-slate-500">
                Página <span className="font-medium text-slate-900">{currentPage}</span> de <span className="font-medium text-slate-900">{totalPages}</span>
              </span>
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium transition-colors ${currentPage === totalPages ? 'text-slate-300 bg-slate-50 cursor-not-allowed' : 'text-slate-600 hover:bg-slate-50 hover:text-teal-600'
                  }`}
              >
                Siguiente
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-20 bg-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold mb-2">+55%</p>
              <p className="text-teal-100">Asistencia a consultas</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">+60%</p>
              <p className="text-teal-100">Resultados positivos en chat</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">~19</p>
              <p className="text-teal-100">Años de trayectoria</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Contacto</h2>
            <p className="text-lg text-slate-600">¿Interesado en trabajar juntos? Ponte en contacto conmigo.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm">
                  <Mail className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Correo Electrónico</p>
                  <p className="text-slate-900 font-medium text-sm">shanigretel@gmail.com</p>
                  <p className="text-slate-900 font-medium text-sm">vidasaludable24pro@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm">
                  <Phone className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Teléfono</p>
                  <p className="text-slate-900 font-medium">+57 314 3639187</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm">
                  <MapPin className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Ubicación</p>
                  <p className="text-slate-900 font-medium">Barranquilla, Colombia (Disponible Remoto)</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm">
                  <Shield className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Tarjeta Profesional</p>
                  <p className="text-slate-900 font-medium">05286</p>
                </div>
              </div>
            </div>

            <form action={async (formData) => {
              setIsSubmitting(true);
              setStatusMessage("");
              const result = await sendEmail(formData);
              setIsSubmitting(false);
              if (result.success) {
                setIsSuccess(true);
                setStatusMessage("¡Mensaje enviado con éxito!");
              } else {
                setIsSuccess(false);
                setStatusMessage(result.error || "Ocurrió un error.");
              }
            }} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-1">Nombre</label>
                <input name="name" type="text" required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 bg-white" placeholder="Tu nombre" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-1">Correo</label>
                <input name="email" type="email" required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 bg-white" placeholder="tu@email.com" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-1">Mensaje</label>
                <textarea name="message" required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 bg-white h-32" placeholder="Tu mensaje..."></textarea>
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed">
                {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
              </button>
              {statusMessage && (
                <p className={`text-sm text-center font-medium ${isSuccess ? "text-teal-600" : "text-rose-500"}`}>
                  {statusMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white border-t border-slate-100 text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} Viviana Ortiz. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
