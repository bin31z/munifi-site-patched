"use client";
import { motion } from "framer-motion";
import { Building2, ShieldCheck, FileSpreadsheet, Network, Layers, LineChart, ClipboardList, Mail, Phone, Calendar, Globe2 } from "lucide-react";

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-slate-600 grid place-items-center text-white shadow">
              <Building2 className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-base font-bold tracking-tight">Munifi Partners LLC</div>
              <div className="text-xs text-slate-500">Finance and IT support for local government</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#process">Approach</a>
            <a className="nav-link" href="#contact">Contact</a>
            <a href="#contact" className="hidden lg:block btn btn-primary">Get in Touch</a>
          </nav>
          <a href="#contact" className="md:hidden btn btn-primary">Contact</a>
        </div>
      </div>
    </header>
  );
}

function Section({ id, children, className = "" }: { id: string, children: React.ReactNode, className?: string }) {
  return <section id={id} className={`section ${className}`}>{children}</section>;
}

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <Section id="home" className="bg-gradient-to-b from-white to-slate-50">
        <div className="container">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
                className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
                Helping local governments stay organized and ready
              </motion.h1>
              <p className="mt-4 text-base md:text-lg text-slate-700 max-w-prose">
                At Munifi Partners, we work side by side with city and district staff to make sure finances and technology are in good shape. 
                Whether it’s preparing reports, strengthening everyday practices, or helping with outside audits, our goal is to make the process smoother and less stressful.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#contact" className="btn btn-primary rounded-2xl">Request a Conversation</a>
                <a href="#services" className="text-slate-700 font-medium">Learn more</a>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 max-w-md text-sm text-slate-600">
                <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4"/> Clear and reliable financial reports</div>
                <div className="flex items-center gap-2"><Network className="h-4 w-4"/> Safer and better‑managed technology</div>
                <div className="flex items-center gap-2"><FileSpreadsheet className="h-4 w-4"/> State reporting support</div>
                <div className="flex items-center gap-2"><LineChart className="h-4 w-4"/> Helpful summaries for councils</div>
              </div>
            </div>
            <div className="card border-0 shadow-xl">
              <div className="card-header"><div className="card-title">What we do</div></div>
              <div className="card-content grid gap-4 text-slate-700">
                <div><strong>Audit preparation</strong><br/> Tidying records and schedules so external reviews go more smoothly.</div>
                <div><strong>Financial reporting</strong><br/> Drafting clear annual reports that meet standards and explain the numbers.</div>
                <div><strong>Technology support</strong><br/> Simple steps to keep access, backups, and system changes in good order.</div>
                <div><strong>State filings</strong><br/> Helping complete required state reports accurately and on time.</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="about">
        <div className="container">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">About Munifi Partners</h2>
              <p className="mt-4 text-slate-700">
                Our team has worked with local governments for many years. We understand the challenges of small finance teams and busy IT departments. 
                We focus on practical solutions and clear communication.
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="card"><div className="card-content p-5">
                  <div className="text-sm text-slate-500">Founder</div>
                  <div className="font-semibold">Bin Zeng, CPA</div>
                  <div className="text-sm text-slate-600 mt-1">More than 20 years helping cities with financial reports and audits.</div>
                </div></div>
                <div className="card"><div className="card-content p-5">
                  <div className="text-sm text-slate-500">Co‑Founder</div>
                  <div className="font-semibold">[Partner Name], CISA</div>
                  <div className="text-sm text-slate-600 mt-1">Experienced in technology reviews and making sure systems are set up responsibly.</div>
                </div></div>
              </div>
            </div>
            <div>
              <div className="card h-full">
                <div className="card-header"><div className="card-title">Who we help</div></div>
                <div className="card-content grid gap-3 text-sm text-slate-700">
                  <div className="flex items-center gap-2"><Globe2 className="h-4 w-4"/> Cities, counties, and districts</div>
                  <div className="flex items-center gap-2"><Layers className="h-4 w-4"/> Teams with limited staff or time</div>
                  <div className="flex items-center gap-2"><ClipboardList className="h-4 w-4"/> Agencies preparing for outside audits</div>
                  <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4"/> Groups working to improve technology and security</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="services" className="bg-white">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Services</h2>
          <p className="mt-2 text-slate-700">We provide support in areas that matter most to local governments.</p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: ClipboardList, title: "Audit readiness", bullets: ["Organizing records and reconciliations","Preparing schedules for auditors","Helping manage audit requests"] },
              { icon: FileSpreadsheet, title: "Financial reports", bullets: ["Drafting annual reports","Explaining results clearly","Supporting state and national standards"] },
              { icon: ShieldCheck, title: "Grant and federal support", bullets: ["Preparing reports on grant spending","Helping follow funding rules","Planning improvements if findings occur"] },
              { icon: Network, title: "Technology practices", bullets: ["Reviewing who has access","Checking backups and recovery plans","Making sure changes are tracked"] },
              { icon: Layers, title: "Everyday controls", bullets: ["Simple process guides","Identifying risks early","Sharing ways to prevent mistakes or fraud"] },
              { icon: LineChart, title: "Budget and council help", bullets: ["Preparing budget summaries","Designing easy‑to‑read charts","Supporting public presentations"] },
            ].map((s, idx) => (
              <div key={idx} className="card hover:shadow-lg transition-shadow">
                <div className="card-header flex flex-row items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-slate-700 text-white grid place-items-center">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="card-title">{s.title}</div>
                </div>
                <div className="card-content">
                  <ul className="mt-1 space-y-2 text-sm text-slate-700 list-disc list-inside">
                    {s.bullets.map((b, i) => (<li key={i}>{b}</li>))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="process">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Our approach</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {[
              { step: "1", title: "Listen", desc: "Understand your needs and timeline." },
              { step: "2", title: "Organize", desc: "Focus on the most urgent tasks first." },
              { step: "3", title: "Support", desc: "Prepare reports, strengthen practices, and provide training." },
              { step: "4", title: "Share", desc: "Deliver materials and help explain them to councils or the public." },
            ].map((p, i) => (
              <div key={i} className="card">
                <div className="card-content p-6">
                  <div className="text-slate-700 font-extrabold text-xl">{p.step}</div>
                  <div className="font-semibold mt-1">{p.title}</div>
                  <p className="mt-2 text-sm text-slate-700">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="contact" className="bg-white">
        <div className="container">
          <div className="grid gap-10 md:grid-cols-5">
            <div className="md:col-span-2">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Contact us</h2>
              <p className="mt-3 text-slate-700">We welcome questions from city staff, council members, or community partners. Please share a little about what you need and we’ll reply soon.</p>
              <div className="mt-6 space-y-2 text-sm text-slate-700">
                <div className="flex items-center gap-2"><Mail className="h-4 w-4"/> info@munifipartners.com</div>
                <div className="flex items-center gap-2"><Phone className="h-4 w-4"/> (555) 555‑0123</div>
                <div className="flex items-center gap-2"><Calendar className="h-4 w-4"/> Mon–Fri, 9:00–5:00 PT</div>
              </div>
            </div>
            <div className="card md:col-span-3">
              <div className="card-content p-6">
                <form className="grid gap-4" onSubmit={(e)=>{e.preventDefault(); alert('Thanks! We will be in touch.');}}>
                  <div className="grid gap-2">
                    <label className="text-sm font-medium">Name</label>
                    <input className="h-10 rounded-xl border px-3" placeholder="Your name" />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm font-medium">Email</label>
                    <input className="h-10 rounded-xl border px-3" type="email" placeholder="you@agency.gov" />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm font-medium">Organization</label>
                    <input className="h-10 rounded-xl border px-3" placeholder="City of… / District" />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm font-medium">Message</label>
                    <textarea className="rounded-xl border px-3 py-2" rows={5} placeholder="How we can help" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500">We’ll respond within two business days.</div>
                    <button className="btn btn-primary rounded-2xl" type="submit">Send</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <footer className="border-t bg-white">
        <div className="container py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-slate-600">© {new Date().getFullYear()} Munifi Partners LLC</div>
            <div className="flex items-center gap-6 text-sm text-slate-600">
              <a href="#about" className="hover:text-slate-900">About</a>
              <a href="#services" className="hover:text-slate-900">Services</a>
              <a href="#contact" className="hover:text-slate-900">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
