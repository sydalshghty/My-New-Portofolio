import { useState } from "react";
import { ExternalLink, Code } from "lucide-react";
import projects from "../../projects.json";
import { projectsAr, ui } from "../content";

export function Card({ p, t, lang, full }) {
  const [broken, setBroken] = useState(false);
  const [name, desc] = (lang === "ar" && projectsAr[p.id]) || [p.name, p.description];
  return (
    <article className="card flex flex-col overflow-hidden">
      {broken
        ? <div className="grid aspect-video place-items-center bg-[#0F2742] p-4 text-center font-bold text-[#C0C1FF]">{name}</div>
        : <img src={p.img} alt={name} loading="lazy" onError={() => setBroken(true)} className="aspect-video w-full object-cover object-top" />}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <ul className="flex flex-wrap gap-2" dir="ltr">
          {[t.cats[p.category] || p.category, ...p.skills].slice(0, full ? 5 : 3).map((s) => <li key={s} className="tag">{s}</li>)}
        </ul>
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold">{name}</h3>
          <div className="flex gap-3">
            <a href={p.codeLink} target="_blank" rel="noreferrer" aria-label={t.code} title={t.code}><Code size={18} /></a>
            <a href={p.linkView} target="_blank" rel="noreferrer" aria-label={t.live} title={t.live}><ExternalLink size={18} /></a>
          </div>
        </div>
        {full && <p className="muted text-sm">{desc}</p>}
      </div>
    </article>
  );
}

export default function Projects({ t, lang }) {
  const [cat, setCat] = useState("All");
  const cats = ["All", ...new Set(projects.map((p) => p.category))];
  return (
    <section className="sec">
      <h1 className="mb-3 text-4xl font-extrabold">{ui[lang].works}</h1>
      <p className="muted mb-8">{ui[lang].sub}</p>
      <div className="mb-10 flex flex-wrap gap-3 border-b border-slate-200 pb-8 dark:border-[#464554]">
        {cats.map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`${cat === c ? "btn" : "ghost"} py-2`}>{c === "All" ? t.all : t.cats[c] || c}</button>)}
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.filter((p) => cat === "All" || p.category === cat).map((p) => <Card key={p.id} p={p} t={t} lang={lang} />)}
      </div>
    </section>
  );
}
