import { Link } from "react-router-dom";
import { CircleCheck } from "lucide-react";
import photo from "../assets/profile-img.png";
import { skills, cv, resume, ui } from "../content";
import { Card } from "./Projects";
import projects from "../../projects.json";

const code = `const developer = {
  name: "Saeed Mohamed",
  role: "Front-End Developer",
  stack: ["React", "Redux Toolkit", "Tailwind"],
  location: "Cairo, Egypt",
  available: true,
};`;

export default function Home({ t, lang }) {
  const u = ui[lang];
  return (
    <>
      <section className="bg-gradient-to-br from-[#EEF2FF] to-transparent dark:from-[#0B1C30]">
        <div className="sec grid items-center gap-12 md:grid-cols-[1.6fr_1fr]">
          <div>
            <span className="tag">{u.badge}</span>
            <h1 className="my-5 text-4xl font-extrabold leading-tight md:text-5xl md:leading-tight">{u.h1[0]}<span className="accent">{u.h1[1]}</span>{u.h1[2]}</h1>
            <p className="muted mb-8 max-w-xl">{t.intro}</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/projects" className="btn">{t.view}</Link>
              <Link to="/contact" className="ghost">{t.talk}</Link>
              <a href={cv} download className="ghost">{resume[lang].download}</a>
            </div>
          </div>
          <div className="card mx-auto aspect-[3/4] w-full max-w-64 overflow-hidden">
            <img src={photo} alt={t.name} className="h-full w-full bg-[#4F46E5] object-cover object-[50%_75%] dark:bg-[#8083FF]" />
          </div>
        </div>
      </section>

      <section className="sec">
        <h2 className="h2">{u.arsenal}<span className="mt-3 block h-1 w-14 bg-[#4F46E5] dark:bg-[#8083FF]" /></h2>
        <div className="grid gap-4 md:grid-cols-4">
          {Object.entries(skills).map(([key, list]) => (
            <div key={key} className={`card p-6 ${key === "core" ? "md:col-span-2" : ""}`}>
              <h3 className="mb-4 font-bold">{t.groups[key]}</h3>
              <ul className="flex flex-wrap gap-2" dir="ltr">{list.map((s) => <li key={s} className="tag normal-case">{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="text-2xl font-bold md:text-3xl">{u.featured}</h2><p className="muted text-sm">{u.sub}</p></div>
          <Link to="/projects" className="accent text-sm font-semibold">{u.viewAll}</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">{projects.slice(0, 3).map((p) => <Card key={p.id} p={p} t={t} lang={lang} full />)}</div>
      </section>

      <section className="sec grid items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="h2">{u.qH}</h2>
          <p className="muted mb-6">{t.about}</p>
          {u.q.map(([h, p]) => (
            <div key={h} className="mb-4 flex gap-3">
              <CircleCheck size={20} className="accent shrink-0" />
              <div><h3 className="text-sm font-bold">{h}</h3><p className="muted text-sm">{p}</p></div>
            </div>
          ))}
        </div>
        <div dir="ltr" className="min-w-0 rounded-lg bg-[#0B1120] p-5 shadow-xl">
          <div className="mb-4 flex gap-2">{["#FF5F56", "#FFBD2E", "#27C93F"].map((c) => <span key={c} className="size-3 rounded-full" style={{ background: c }} />)}</div>
          <pre className="overflow-x-auto text-xs leading-7 text-[#86EFAC]">{code}</pre>
        </div>
      </section>

      <section className="sec">
        <h2 className="h2">{t.servicesH}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {t.services.map(([h, p]) => <div key={h} className="card p-6"><h3 className="mb-2 font-bold">{h}</h3><p className="muted text-sm">{p}</p></div>)}
        </div>
      </section>

      <section className="sec">
        <h2 className="h2">{t.processH}</h2>
        <ol className="grid gap-4 md:grid-cols-4">
          {t.process.map(([h, p], i) => <li key={h} className="card p-5"><span className="accent font-extrabold">{i + 1}</span><h3 className="my-2 font-bold">{h}</h3><p className="muted text-sm">{p}</p></li>)}
        </ol>
      </section>

      <section className="sec">
        <div className="flex flex-col items-center gap-5 rounded-2xl bg-[#4F46E5] px-6 py-14 text-center text-white dark:bg-[#8083FF] dark:text-[#0D0096]">
          <h2 className="text-3xl font-extrabold">{t.contactH}</h2>
          <p className="text-sm">{u.availP}</p>
          <Link to="/contact" className="ghost border-current">{t.talk}</Link>
        </div>
      </section>
    </>
  );
}
