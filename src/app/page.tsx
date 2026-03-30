"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Code2, MonitorPlay, ShoppingCart, Smartphone, Activity, Laptop, Mail, MessageCircle } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
        {/* Navigation / Header */}
        <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="text-2xl font-bold tracking-tighter text-gray-900">Vibe<span className="text-primary">coding</span>.in</div>
                <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
                    <a href="#about" className="hover:text-primary transition">About</a>
                    <a href="#services" className="hover:text-primary transition">Services</a>
                    <a href="#work" className="hover:text-primary transition">Work</a>
                    <a href="#contact" className="hover:text-primary transition">Contact</a>
                </nav>
                <a href="#contact" className="bg-primary hover:bg-[#1557b0] text-white px-5 py-2.5 rounded-md text-sm font-medium transition-all shadow-sm">Get Started</a>
            </div>
        </header>

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="inline-block px-4 py-1.5 rounded-full bg-[#e8f0fe] text-primary text-sm font-medium mb-6">
                        Professional Web & Software Solutions
                    </div>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-[#202124] leading-tight">
                        Build software <br/> that <span className="text-primary">grows</span> <br/> your business.
                    </h1>
                    <p className="text-lg md:text-xl text-[#5f6368] mb-10 max-w-lg leading-relaxed">
                        We design and develop high-performance websites, web applications, and custom software solutions for startups, clinics, and businesses.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mb-10">
                        <a href="#contact" className="bg-primary hover:bg-[#1557b0] text-white px-8 py-4 rounded-md font-medium flex items-center justify-center gap-2 transition-all shadow-md">
                            Get Started <ArrowRight className="w-5 h-5" />
                        </a>
                        <a href="#work" className="bg-white hover:bg-gray-50 text-primary border border-gray-300 px-8 py-4 rounded-md font-medium transition-all text-center">
                            View Projects
                        </a>
                    </div>
                    
                    <div className="flex flex-wrap gap-4">
                        {["Fast", "Clean UI/UX", "Scalable", "Professional"].map((trait, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm text-[#5f6368] font-medium">
                                <CheckCircle2 className="w-4 h-4 text-[#1e8e3e]" />
                                {trait}
                            </div>
                        ))}
                    </div>
                </motion.div>
                
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] border border-gray-100"
                >
                    <img 
                        src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200" 
                        alt="Modern Software Development" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent mix-blend-multiply" />
                </motion.div>
            </div>
        </section>

        {/* About Us */}
        <section id="about" className="py-24 px-6 bg-surface border-y border-gray-100">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }} 
                    whileInView={{ opacity: 1, x: 0 }} 
                    viewport={{ once: true }}
                    className="relative rounded-[2rem] overflow-hidden shadow-xl aspect-square md:aspect-auto md:h-full border border-gray-200"
                >
                    <img 
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
                        alt="Our Team" 
                        className="w-full h-full object-cover"
                    />
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                    <h2 className="text-4xl font-bold mb-6 text-[#202124]">About <span className="text-primary">Us</span></h2>
                    <p className="text-[#5f6368] text-lg mb-8 leading-relaxed">
                        At Vibecoding, we specialize in building modern, clean, and high-performing digital products. From business websites to advanced ERP systems, we transform ideas into powerful solutions that deliver real results.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {[
                            { title: "Clean UI/UX", desc: "Design-first, user-centric approach" },
                            { title: "High Performance", desc: "Lightning fast, optimized speeds" },
                            { title: "Scalable Architecture", desc: "Built robustly for the future" },
                            { title: "Business-driven", desc: "ROI and conversion focused results" }
                        ].map((item, i) => (
                            <div key={i} className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                                <h3 className="font-bold text-[#202124] mb-2">{item.title}</h3>
                                <p className="text-sm text-[#5f6368]">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>

        {/* Services */}
        <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
            <div className="mb-16">
                <h2 className="text-4xl font-bold mb-4 text-[#202124]">Our <span className="text-primary">Services</span></h2>
                <p className="text-[#5f6368] text-lg max-w-2xl">Tailored digital solutions to elevate your brand and streamline operations.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                    { icon: MonitorPlay, title: "Website Development", desc: "Responsive, SEO-friendly, and modern websites tailored for your business.", color: "text-[#1a73e8]", bg: "bg-[#e8f0fe]" },
                    { icon: Code2, title: "Custom Software", desc: "ERP systems, dashboards, and automation tools designed for efficiency.", color: "text-[#1e8e3e]", bg: "bg-[#e6f4ea]" },
                    { icon: Activity, title: "EMR / Clinic Systems", desc: "Complete healthcare management solutions for clinics and hospitals.", color: "text-[#d93025]", bg: "bg-[#fce8e6]" },
                    { icon: ShoppingCart, title: "E-commerce", desc: "Online stores with payment integration and powerful admin dashboards.", color: "text-[#f9ab00]", bg: "bg-[#fef7e0]" },
                    { icon: Smartphone, title: "Web Applications", desc: "Custom SaaS platforms and advanced, highly interactive web tools.", color: "text-[#a142f4]", bg: "bg-[#f3e8fd]" }
                ].map((service, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                        <div className={`w-14 h-14 rounded-xl ${service.bg} flex items-center justify-center mb-6`}>
                            <service.icon className={`w-7 h-7 ${service.color}`} />
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-[#202124]">{service.title}</h3>
                        <p className="text-[#5f6368] leading-relaxed">{service.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>

        {/* Portfolio */}
        <section id="work" className="py-24 px-6 bg-surface border-y border-gray-100">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-[#202124]">Featured <span className="text-primary">Work</span></h2>
                    <p className="text-[#5f6368] text-lg max-w-2xl">Explore projects demonstrating our commitment to quality, speed, and design.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { title: "Bliss Shore", desc: "Healthcare Website", url: "https://bliss-shore1.vercel.app/", img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800" },
                        { title: "Dreamscape Scene", desc: "Creative UI Project", url: "https://dreamscape-scene.vercel.app/", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800" },
                        { title: "ERP System", desc: "Hospital Management", url: "https://erpnew-three.vercel.app/", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800" }
                    ].map((project, i) => (
                        <motion.a href={project.url} target="_blank" rel="noreferrer" key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group block mb-4">
                            <div className="relative rounded-2xl overflow-hidden shadow-sm border border-gray-200 mb-4 aspect-[4/3]">
                                <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-[#202124] group-hover:text-primary transition-colors">{project.title}</h3>
                            <p className="text-[#5f6368]">{project.desc}</p>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>

        {/* Meta Section (Tech + Why Us) */}
        <section className="py-24 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
            <div>
                <h2 className="text-3xl font-bold mb-8 text-[#202124]">Technologies We Use</h2>
                <div className="flex flex-wrap gap-3">
                    {["Next.js", "React.js", "Supabase", "Tailwind CSS", "Node.js"].map((tech, i) => (
                        <div key={i} className="px-5 py-2.5 rounded-full border border-gray-200 bg-white text-[#5f6368] font-medium shadow-sm hover:border-primary hover:text-primary transition-colors cursor-default">
                            {tech}
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <h2 className="text-3xl font-bold mb-8 text-[#202124]">Why Choose Vibecoding?</h2>
                <ul className="space-y-4">
                    {[
                        "Modern & clean design approach",
                        "Fast, reliable delivery",
                        "Affordable, transparent pricing",
                        "Real business-driven solutions",
                        "Ongoing support & maintenance"
                    ].map((reason, i) => (
                        <li key={i} className="flex items-center gap-3 text-[#5f6368] text-lg font-medium">
                            <CheckCircle2 className="w-5 h-5 text-[#1e8e3e] shrink-0" />
                            {reason}
                        </li>
                    ))}
                </ul>
            </div>
        </section>

        {/* CTA & Contact */}
        <section id="contact" className="py-24 px-6 bg-[#f8f9fa] border-t border-gray-200">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#202124]">Ready to grow your business?</h2>
                <p className="text-xl text-[#5f6368] mb-10 max-w-2xl mx-auto">Get your website or software built fast, professionally, and exactly how you envision it.</p>
                
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a href="mailto:adilnabhanc.v@gmail.com" className="bg-primary text-white border border-transparent px-8 py-4 rounded-md font-medium flex items-center justify-center gap-2 hover:bg-[#1557b0] transition-colors shadow-md">
                        <Mail className="w-5 h-5" /> Email Us
                    </a>
                    <a href="https://wa.me/919656151233" target="_blank" rel="noreferrer" className="bg-white text-[#202124] border border-gray-300 px-8 py-4 rounded-md font-medium flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors shadow-sm">
                        <MessageCircle className="w-5 h-5 text-[#1e8e3e]" /> WhatsApp: +91 9656151233
                    </a>
                </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-[#5f6368] border-t border-gray-200 text-sm">
            <p>© {new Date().getFullYear()} Vibecoding.in. All rights reserved.</p>
        </footer>
    </main>
  );
}
