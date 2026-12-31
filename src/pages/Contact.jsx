import { useState } from "react";
import { Mail, MapPin, MessageSquare } from "lucide-react";
import { links, ui, resume } from "../content";

export default function Contact({ t, lang }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const send = (e) => {
    e.preventDefault();
    const body = encodeURIComponent(`${msg}\n\n${name}\n${email}`);
    if (e.nativeEvent.submitter?.value === "mail") window.location.href = `mailto:${links.email}?body=${body}`;
    else window.open(`${links.whatsapp}?text=${body}`, "_blank", "noopener");
  };
  const field = "w-full rounded border border-slate-200 bg-white px-3 py-2.5 font-normal dark:border-[#464554] dark:bg-[#26364A]";
  const u = ui[lang];
  const info = [[Mail, u.email, links.email], [MapPin, u.loc, resume[lang].city], [MessageSquare, "WhatsApp", "+20 127 138 2350"]];

  return (
    <section className="sec">
      <p className="tag mb-4 inline-block">{u.badge}</p>
      <h1 className="mb-4 text-3xl font-extrabold md:text-5xl md:leading-tight">{u.build[0]}<span className="accent">{u.build[1]}</span>{u.build[2]}</h1>
      <p className="muted mb-10 max-w-xl">{t.contactP}</p>
      <div className="grid items-start gap-5 md:grid-cols-[1.5fr_1fr]">
        <div className="card p-6">
          <h2 className="mb-5 text-lg font-bold">{u.send}</h2>
          <form onSubmit={send} className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-semibold">{t.fName}
              <input required value={name} onChange={(e) => setName(e.target.value)} className={field} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold">{u.email}
              <input type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold sm:col-span-2">{t.fMsg}
              <textarea required rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} className={field} />
            </label>
            <div className="flex flex-wrap gap-4 sm:col-span-2">
              <button className="btn" value="wa">{t.wa}</button>
              <button className="ghost" value="mail">{t.mail}</button>
            </div>
          </form>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card p-5">
            <h2 className="mb-4 font-bold">{u.info}</h2>
            {info.map(([Icon, label, value]) => (
              <div key={label} className="mb-3 flex items-center gap-3">
                <span className="tag p-2"><Icon size={16} /></span>
                <div className="min-w-0"><p className="muted text-xs uppercase">{label}</p><p className="break-all text-sm" dir="auto">{value}</p></div>
              </div>
            ))}
          </div>
          <div className="card p-5">
            <h2 className="mb-4 font-bold">{u.social}</h2>
            <div className="grid grid-cols-2 gap-3">
              <a href={links.linkedin} target="_blank" rel="noreferrer" className="ghost">LinkedIn</a>
              <a href={links.github} target="_blank" rel="noreferrer" className="ghost">GitHub</a>
            </div>
          </div>
          <div className="rounded-lg bg-[#4F46E5] p-8 text-center text-white dark:hidden"><h2 className="mb-1 font-bold">{u.avail}</h2><p className="text-xs">{u.availP}</p></div>
          <div className="card hidden p-8 text-center dark:block" dir="ltr"><p className="muted font-mono text-xs">// status code</p><p className="text-xl font-extrabold tracking-widest">200 OK</p></div>
        </div>
      </div>
      <div className="relative mt-10 h-64 overflow-hidden rounded-lg bg-[#1A2238] dark:hidden" style={{ backgroundImage: "linear-gradient(#ffffff14 1px, transparent 1px), linear-gradient(90deg, #ffffff14 1px, transparent 1px)", backgroundSize: "28px 28px", }}>
        <div className="absolute bottom-4 start-4 rounded bg-slate-100 px-5 py-4 text-sm text-slate-900"><p className="font-bold">{u.loc}</p><p>{resume[lang].city}</p></div>
      </div>
    </section>
  );
}
