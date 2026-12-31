import photo from "../assets/profile-img.png";
import { cv, resume } from "../content";

export default function About({ t, lang }) {
  const r = resume[lang];
  return (
    <div className="sec">
      <div className="grid items-center gap-12 md:grid-cols-[2fr_1fr]">
        <div>
          <h1 className="mb-6 text-3xl font-extrabold md:text-5xl md:leading-snug">{t.aboutH}</h1>
          <p className="muted mb-4 text-lg">{t.about}</p>
          <p className="muted mb-8">{r.langs}</p>
          <a href={cv} download className="btn">{r.download}</a>
        </div>
        <div className="mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-t-full rounded-b-3xl bg-[#4F46E5] dark:bg-[#8083FF]">
          <img src={photo} alt={t.name} className="h-full w-full object-cover object-[50%_75%]" />
        </div>
      </div>

      <h2 className="h2 mt-20">{r.expH}</h2>
      <article className="card p-6 md:p-8">
        <h3 className="text-lg font-bold">{r.job}</h3>
        <p className="muted mb-4 text-sm">{r.company}</p>
        <ul className="muted list-disc ps-5">{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </article>

      <h2 className="h2 mt-20">{r.eduH}</h2>
      <article className="card p-6 md:p-8">
        <h3 className="text-lg font-bold">{r.degree}</h3>
        <p className="muted text-sm">{r.uni}</p>
      </article>
    </div>
  );
}
