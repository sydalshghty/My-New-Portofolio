import { useEffect, useState } from "react";
import { Routes, Route, NavLink, Link, useLocation } from "react-router-dom";
import { Sun, Moon, Menu, X, House, LayoutGrid, User, MessageSquare } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { text, links, resume, cv } from "./content";
import About from "./pages/About";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } };

export default function App() {
  const [dark, setDark] = useState(() => read("theme") === "dark");
  const [lang, setLang] = useState(() => read("lang") || (navigator.language.startsWith("ar") ? "ar" : "en"));
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const t = text[lang];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    save("theme", dark ? "dark" : "light");
  }, [dark]);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = `${t.name} | ${t.role}`;
    save("lang", lang);
  }, [lang, t]);


  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  const items = [["/", t.nav[0], House], ["/projects", t.nav[1], LayoutGrid], ["/about", resume[lang].about, User], ["/contact", t.nav[2], MessageSquare]];
  const nav = items.map(([to, label]) => (
    <NavLink key={to} to={to} end className={({ isActive }) => `border-b-2 py-1 text-sm ${isActive ? "accent border-current" : "muted border-transparent"}`}>{label}</NavLink>
  ));
  const langBtn = <button className="cursor-pointer text-sm font-semibold" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{t.other}</button>;

  return (
    <>
      <header className="bar sticky top-0 z-40">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link to="/" className="font-extrabold">{lang === 'en' ? text.en.name : text.ar.name}</Link>
          <nav className="hidden gap-8 md:flex">{nav}</nav>
          <div className="flex items-center gap-4">
            {langBtn}
            <button className="cursor-pointer" aria-label="Theme" onClick={() => setDark(!dark)}>{dark ? <Moon size={19} /> : <Sun size={19} />}</button>
            <button className="cursor-pointer md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(true)}><Menu /></button>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 md:hidden" onClick={() => setOpen(false)}>
          <aside className="h-full w-72 bg-white p-5 dark:bg-[#26364A]" onClick={(e) => e.stopPropagation()}>
            <div className="mb-10 flex items-center justify-between">
              <span className="text-lg font-bold">SaeedMohamed</span>
              <button className="cursor-pointer" aria-label="Close" onClick={() => setOpen(false)}><X /></button>
            </div>
            <nav className="flex flex-col gap-2">
              {items.map(([to, label, Icon]) => (
                <NavLink key={to} to={to} end onClick={() => setOpen(false)}
                  className={({ isActive }) => `flex items-center gap-4 rounded-xl px-4 py-3 ${isActive ? "bg-[#4F46E5] text-white dark:bg-[#364559] dark:text-[#C0C1FF]" : "muted"}`}>
                  <Icon size={20} />{label}
                </NavLink>
              ))}
            </nav>
          </aside>
        </div>
      )}

      <main>
        <Routes>
          <Route path="/" element={<Home t={t} lang={lang} />} />
          <Route path="/about" element={<About t={t} lang={lang} />} />
          <Route path="/projects" element={<Projects t={t} lang={lang} />} />
          <Route path="*" element={<Contact t={t} lang={lang} />} />
        </Routes>
      </main>

      <footer className="bar border-t">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-10 pb-24">
          <div>
            <p className="font-extrabold">SaeedMohamed</p>
            <p className="muted text-xs">© {new Date().getFullYear()} {t.name}. {resume[lang].city}</p>
          </div>
          <div className="muted flex flex-wrap gap-6 text-xs uppercase tracking-wide">
            <a href={cv} download>{resume[lang].download}</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={links.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
      </footer>
      <a href={links.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"
        className="fixed bottom-5 end-5 z-40 grid size-13 place-items-center rounded-full bg-[#25D366] text-2xl text-white"><FaWhatsapp /></a>
    </>
  );
}
