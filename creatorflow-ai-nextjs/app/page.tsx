"use client";

import { useMemo, useState } from "react";

type IconName =
  | "home" | "video" | "captions" | "image" | "voice" | "reddit"
  | "story" | "settings" | "support" | "spark" | "plus" | "play"
  | "download" | "more" | "search" | "clock" | "credit" | "menu"
  | "arrow" | "check";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/></>,
    video: <><rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/></>,
    captions: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h4M7 14h3M15 10h2M15 14h3"/></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 2-2 5 5"/></>,
    voice: <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></>,
    reddit: <><circle cx="12" cy="12" r="9"/><circle cx="9" cy="11" r="1"/><circle cx="15" cy="11" r="1"/><path d="M8.5 14.5c2 1.5 5 1.5 7 0M14 6l1.5-2 2.5 1"/></>,
    story: <><path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/></>,
    settings: <><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="m19.4 15 .1.1-1.7 2.9-.1-.1a2 2 0 0 0-2.2.2l-.2.1a2 2 0 0 0-.8 1.7V20h-3.4v-.1a2 2 0 0 0-.8-1.7l-.2-.1a2 2 0 0 0-2.2-.2l-.1.1-1.7-2.9.1-.1a2 2 0 0 0 0-2.1l-.1-.2a2 2 0 0 0-1.7-.8H4V8.5h.1a2 2 0 0 0 1.7-.8l.1-.2a2 2 0 0 0 0-2.1l-.1-.1 1.7-2.9.1.1a2 2 0 0 0 2.2-.2l.2-.1a2 2 0 0 0 .8-1.7V.5h3.4v.1a2 2 0 0 0 .8 1.7l.2.1a2 2 0 0 0 2.2.2l.1-.1 1.7 2.9-.1.1a2 2 0 0 0 0 2.1l.1.2a2 2 0 0 0 1.7.8h.1v3.4h-.1a2 2 0 0 0-1.7.8l-.1.2a2 2 0 0 0 0 2.1Z" transform="scale(.7) translate(5 5)"/></>,
    support: <><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.3 1.8c-.9.8-1.8 1.1-1.8 2.7"/><path d="M12 17h.01"/></>,
    spark: <><path d="m12 2 1.5 6.5L20 10l-6.5 1.5L12 18l-1.5-6.5L4 10l6.5-1.5L12 2Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    play: <><path d="m9 6 9 6-9 6V6Z"/></>,
    download: <><path d="M12 4v11"/><path d="m8 11 4 4 4-4"/><path d="M5 20h14"/></>,
    more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    credit: <><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>
  };
  return <svg {...common}>{paths[name]}</svg>;
}

const tools = [
  { id: "video", label: "AI Video Generator", icon: "video" as IconName, desc: "Turn ideas into short videos." },
  { id: "captions", label: "Auto Captions", icon: "captions" as IconName, desc: "Add dynamic captions." },
  { id: "image", label: "AI Image Generator", icon: "image" as IconName, desc: "Create visuals from prompts." },
  { id: "voice", label: "AI Voiceover", icon: "voice" as IconName, desc: "Natural narration voices.", soon: true },
];

const templates = [
  { id: "reddit", label: "Reddit Video", icon: "reddit" as IconName, desc: "Turn stories into videos." },
  { id: "story", label: "AI Story Video", icon: "story" as IconName, desc: "Build captivating stories." },
];

const initialVideos = [
  { title: "The mystery of the abandoned hotel", type: "AI Story", time: "2 hours ago", status: "Ready", duration: "00:47" },
  { title: "5 facts you didn't know about space", type: "AI Video", time: "Yesterday", status: "Ready", duration: "00:31" },
  { title: "The Reddit story that broke the internet", type: "Reddit", time: "Yesterday", status: "Processing", duration: "—" },
];

export default function Home() {
  const [active, setActive] = useState("home");
  const [sidebar, setSidebar] = useState(true);
  const [prompt, setPrompt] = useState("");
  const [generating, setGenerating] = useState(false);
  const [toast, setToast] = useState("");
  const [videos, setVideos] = useState(initialVideos);
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () => videos.filter(v => v.title.toLowerCase().includes(search.toLowerCase())),
    [videos, search]
  );

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  }

  function generate() {
    if (!prompt.trim()) {
      notify("Add an idea first.");
      return;
    }
    setGenerating(true);
    window.setTimeout(() => {
      setGenerating(false);
      setVideos(v => [{ title: prompt.trim(), type: "AI Video", time: "Just now", status: "Ready", duration: "00:38" }, ...v]);
      setPrompt("");
      setActive("videos");
      notify("Your video is ready.");
    }, 1500);
  }

  return (
    <div className="min-h-screen bg-[#08090b]">
      <aside className={`fixed left-0 top-0 z-40 h-screen border-r border-[#242831] bg-[#0b0d10] transition-all duration-200 ${sidebar ? "w-[250px]" : "w-[72px]"}`}>
        <div className="flex h-[72px] items-center gap-3 border-b border-[#242831] px-5">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#a7f000] text-black">
            <Icon name="spark" size={19}/>
          </div>
          {sidebar && <span className="text-[16px] font-bold tracking-tight">CreatorFlow</span>}
        </div>

        <div className="p-3">
          {sidebar && <div className="px-3 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-[.18em] text-[#666d78]">Workspace</div>}
          <Nav active={active === "home"} label="Home" icon="home" collapsed={!sidebar} onClick={() => setActive("home")} />
          <Nav active={active === "videos"} label="My Videos" icon="video" collapsed={!sidebar} onClick={() => setActive("videos")} />

          {sidebar && <div className="px-3 pb-2 pt-7 text-[10px] font-semibold uppercase tracking-[.18em] text-[#666d78]">Tools</div>}
          {!sidebar && <div className="my-3 border-t border-[#242831]" />}
          {tools.map(t => <Nav key={t.id} active={active === t.id} label={t.label} icon={t.icon} collapsed={!sidebar} soon={t.soon} onClick={() => t.soon ? notify("AI Voiceover is coming soon.") : setActive(t.id)} />)}

          {sidebar && <div className="px-3 pb-2 pt-7 text-[10px] font-semibold uppercase tracking-[.18em] text-[#666d78]">Templates</div>}
          {!sidebar && <div className="my-3 border-t border-[#242831]" />}
          {templates.map(t => <Nav key={t.id} active={active === t.id} label={t.label} icon={t.icon} collapsed={!sidebar} onClick={() => setActive(t.id)} />)}

          {sidebar && <div className="px-3 pb-2 pt-7 text-[10px] font-semibold uppercase tracking-[.18em] text-[#666d78]">More</div>}
          {!sidebar && <div className="my-3 border-t border-[#242831]" />}
          <Nav active={active === "support"} label="Support" icon="support" collapsed={!sidebar} onClick={() => setActive("support")} />
          <Nav active={active === "settings"} label="Settings" icon="settings" collapsed={!sidebar} onClick={() => setActive("settings")} />
        </div>

        <div className="absolute bottom-0 left-0 right-0 border-t border-[#242831] p-3">
          <div className={`flex items-center gap-3 rounded-xl p-2 ${!sidebar ? "justify-center" : ""}`}>
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#a7f000] to-[#4c7000] text-xs font-bold text-black">CF</div>
            {sidebar && <div className="min-w-0"><div className="truncate text-sm font-medium">Creator</div><div className="text-[11px] text-[#747b86]">Free account</div></div>}
          </div>
        </div>
      </aside>

      <main className={`min-h-screen transition-all duration-200 ${sidebar ? "ml-[250px]" : "ml-[72px]"}`}>
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[#242831] bg-[#08090b]/90 px-6 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebar(v => !v)} className="grid h-9 w-9 place-items-center rounded-lg text-[#9ca2ad] hover:bg-white/5 hover:text-white"><Icon name={sidebar ? "menu" : "menu"} /></button>
            <div className="hidden text-sm text-[#777e89] sm:block">Workspace <span className="mx-2">/</span> <span className="text-white">{active === "home" ? "Home" : active}</span></div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-lg border border-[#292e37] bg-[#101216] px-3 py-2 text-xs text-[#9aa0aa] sm:flex">
              <Icon name="credit" size={15}/> 120 credits
            </div>
            <button onClick={() => notify("Upgrade flow opened.")} className="rounded-lg bg-[#a7f000] px-3.5 py-2 text-xs font-bold text-black hover:bg-[#b8ff27]">Upgrade</button>
          </div>
        </header>

        <div className="mx-auto max-w-[1320px] px-5 py-7 sm:px-8">
          {active === "home" && <Dashboard prompt={prompt} setPrompt={setPrompt} generating={generating} generate={generate} notify={notify} setActive={setActive} />}
          {active === "videos" && <Videos videos={filtered} search={search} setSearch={setSearch} notify={notify} />}
          {active === "video" && <Generator title="AI Video Generator" icon="video" placeholder="Describe the video you want to create..." prompt={prompt} setPrompt={setPrompt} generating={generating} generate={generate} />}
          {active === "captions" && <ToolPage title="Auto Captions" icon="captions" description="Upload a video and generate polished, dynamic captions automatically." notify={notify} />}
          {active === "image" && <ToolPage title="AI Image Generator" icon="image" description="Describe any visual and generate a unique image for your content." notify={notify} />}
          {active === "voice" && <ToolPage title="AI Voiceover" icon="voice" description="Create natural narration with expressive AI voices." notify={notify} />}
          {active === "reddit" && <Generator title="Reddit Video" icon="reddit" placeholder="Paste a Reddit story or describe the story you want..." prompt={prompt} setPrompt={setPrompt} generating={generating} generate={generate} />}
          {active === "story" && <Generator title="AI Story Video" icon="story" placeholder="Describe your story idea..." prompt={prompt} setPrompt={setPrompt} generating={generating} generate={generate} />}
          {active === "settings" && <Settings notify={notify} />}
          {active === "support" && <Support />}
        </div>
      </main>

      {toast && <div className="fade-in fixed bottom-5 right-5 z-50 rounded-xl border border-[#343a43] bg-[#15181d] px-4 py-3 text-sm shadow-2xl">{toast}</div>}
    </div>
  );
}

function Nav({ active, label, icon, collapsed, soon, onClick }: { active:boolean; label:string; icon:IconName; collapsed:boolean; soon?:boolean; onClick:()=>void }) {
  return <button onClick={onClick} title={collapsed ? label : undefined} className={`group mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition ${active ? "bg-[#a7f000]/10 text-[#c7ff57]" : "text-[#969da8] hover:bg-white/[.045] hover:text-white"} ${collapsed ? "justify-center px-2" : ""}`}>
    <Icon name={icon} size={17}/>{!collapsed && <><span className="flex-1">{label}</span>{soon && <span className="rounded-full border border-[#343943] px-1.5 py-0.5 text-[9px] uppercase text-[#747b86]">Soon</span>}</>}
  </button>
}

function Dashboard({ prompt, setPrompt, generating, generate, notify, setActive }: any) {
  return <div className="fade-in">
    <div className="mb-8">
      <div className="mb-2 flex items-center gap-2 text-sm text-[#a7f000]"><Icon name="spark" size={16}/> AI content studio</div>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Welcome back, Creator 👋</h1>
      <p className="mt-2 text-sm text-[#7f8691]">Create scroll-stopping short-form content with AI.</p>
    </div>

    <section className="glow relative overflow-hidden rounded-2xl border border-[#2a3038] bg-[#101318] p-5 sm:p-7">
      <div className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-[#a7f000]/10 blur-3xl" />
      <div className="relative">
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold"><div className="grid h-7 w-7 place-items-center rounded-lg bg-[#a7f000] text-black"><Icon name="spark" size={14}/></div> Create with AI</div>
        <div className="rounded-xl border border-[#2b313a] bg-[#0b0d10] p-3">
          <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Make me a video about cats playing with yarn balls..." className="min-h-[105px] w-full resize-none bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-[#555d68]" />
          <div className="flex flex-col gap-3 border-t border-[#242831] pt-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {["Viral", "Story", "Creepy", "Facts"].map(x => <button key={x} onClick={() => setPrompt(`Create a ${x.toLowerCase()} short-form video about `)} className="rounded-full border border-[#2c323a] px-3 py-1.5 text-[11px] text-[#8d949e] hover:border-[#59616c] hover:text-white">{x}</button>)}
            </div>
            <button disabled={generating} onClick={generate} className="flex items-center justify-center gap-2 rounded-lg bg-[#a7f000] px-5 py-2.5 text-xs font-bold text-black disabled:opacity-60">{generating ? "Generating..." : <>Generate <Icon name="arrow" size={14}/></>}</button>
          </div>
        </div>
      </div>
    </section>

    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {tools.map((t) => <button key={t.id} onClick={() => t.soon ? notify("This feature is coming soon.") : setActive(t.id)} className="card group rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#3b424c]">
        <div className="mb-4 flex items-start justify-between"><div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[.045] text-[#cbd1d9] group-hover:bg-[#a7f000]/10 group-hover:text-[#b9ff27]"><Icon name={t.icon}/></div>{t.soon && <span className="rounded-full bg-white/[.04] px-2 py-1 text-[9px] text-[#747b86]">Soon</span>}</div>
        <div className="text-sm font-semibold">{t.label}</div><div className="mt-1 text-xs leading-5 text-[#777f8a]">{t.desc}</div>
      </button>)}
    </div>

    <div className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_.6fr]">
      <div className="card rounded-xl p-5">
        <div className="mb-5 flex items-center justify-between"><div><h2 className="font-semibold">Recent videos</h2><p className="mt-1 text-xs text-[#737a85]">Your latest creations</p></div><button onClick={() => setActive("videos")} className="text-xs text-[#a7f000]">View all →</button></div>
        {initialVideos.slice(0,3).map(v => <VideoRow key={v.title} v={v} />)}
      </div>
      <Stats />
    </div>
  </div>
}

function Stats() {
  return <div className="card rounded-xl p-5">
    <h2 className="font-semibold">Your statistics</h2>
    <p className="mt-1 text-xs text-[#737a85]">This week</p>
    <div className="mt-5 space-y-3">
      <Stat label="Videos exported" value="18" icon="video"/>
      <Stat label="Credits used" value="64" icon="credit"/>
      <Stat label="Time saved" value="4.8h" icon="clock"/>
      <Stat label="Images generated" value="42" icon="image"/>
    </div>
  </div>
}

function Stat({label,value,icon}:{label:string,value:string,icon:IconName}) {
  return <div className="flex items-center justify-between rounded-lg bg-white/[.025] p-3"><div className="flex items-center gap-3"><div className="text-[#737b86]"><Icon name={icon} size={16}/></div><span className="text-xs text-[#8b929c]">{label}</span></div><span className="text-sm font-semibold">{value}</span></div>
}

function VideoRow({v}:{v:any}) {
  return <div className="flex items-center gap-3 border-t border-[#22272f] py-3">
    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#262b33] to-[#111419] text-[#8a919b]"><Icon name="play" size={16}/></div>
    <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{v.title}</div><div className="mt-1 text-[11px] text-[#686f7a]">{v.type} · {v.time}</div></div>
    <span className={`hidden rounded-full px-2 py-1 text-[10px] sm:block ${v.status === "Ready" ? "bg-[#a7f000]/10 text-[#baff2f]" : "bg-amber-400/10 text-amber-300"}`}>{v.status}</span>
    <button className="text-[#6f7681] hover:text-white"><Icon name="more" size={17}/></button>
  </div>
}

function Videos({videos, search, setSearch, notify}:{videos:any[];search:string;setSearch:(s:string)=>void;notify:(s:string)=>void}) {
  return <div className="fade-in">
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><h1 className="text-2xl font-bold">My Videos</h1><p className="mt-1 text-sm text-[#777f89]">Manage your generated content.</p></div><button onClick={() => notify("Select a generator from the sidebar.")} className="flex items-center justify-center gap-2 rounded-lg bg-[#a7f000] px-4 py-2.5 text-xs font-bold text-black"><Icon name="plus" size={15}/> New video</button></div>
    <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#292f37] bg-[#101216] px-3 py-2.5"><Icon name="search" size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search videos..." className="w-full bg-transparent text-sm outline-none placeholder:text-[#555c66]"/></div>
    <div className="card overflow-hidden rounded-xl">
      <div className="grid grid-cols-[1fr_auto_auto] gap-4 border-b border-[#242831] px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#616975]"><span>Video</span><span>Status</span><span>Duration</span></div>
      {videos.map(v => <div key={v.title+v.time} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-[#20252d] px-4 py-4 last:border-0"><div className="flex min-w-0 items-center gap-3"><div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#292f38] to-[#12151a]"><Icon name="play" size={16}/></div><div className="min-w-0"><div className="truncate text-sm font-medium">{v.title}</div><div className="mt-1 text-[11px] text-[#6f7681]">{v.type} · {v.time}</div></div></div><span className={`rounded-full px-2 py-1 text-[10px] ${v.status==="Ready"?"bg-[#a7f000]/10 text-[#baff2f]":"bg-amber-400/10 text-amber-300"}`}>{v.status}</span><span className="text-xs text-[#7a818c]">{v.duration}</span></div>)}
    </div>
  </div>
}

function Generator({title,icon,placeholder,prompt,setPrompt,generating,generate}:{title:string;icon:IconName;placeholder:string;prompt:string;setPrompt:(s:string)=>void;generating:boolean;generate:()=>void}) {
  return <div className="fade-in">
    <div className="mb-7"><div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-[#a7f000]/10 text-[#b9ff27]"><Icon name={icon}/></div><h1 className="text-2xl font-bold">{title}</h1><p className="mt-1 text-sm text-[#777f89]">Create content in seconds with AI.</p></div>
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <div className="card rounded-2xl p-5 sm:p-7">
        <label className="mb-2 block text-xs font-semibold text-[#c9ced5]">Your idea</label>
        <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder={placeholder} className="min-h-[220px] w-full resize-none rounded-xl border border-[#292f37] bg-[#0b0d10] p-4 text-sm outline-none placeholder:text-[#555c66] focus:border-[#56616b]"/>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="text-xs text-[#686f7a]">Estimated cost: <span className="text-[#a7f000]">8 credits</span></div><button onClick={generate} disabled={generating} className="rounded-lg bg-[#a7f000] px-6 py-3 text-xs font-bold text-black disabled:opacity-60">{generating ? "Generating..." : "Generate content"}</button></div>
      </div>
      <div className="card rounded-2xl p-5">
        <h2 className="text-sm font-semibold">Style settings</h2>
        <Setting label="Aspect ratio"><select className="w-full rounded-lg border border-[#292f37] bg-[#0b0d10] p-2.5 text-xs outline-none"><option>9:16 — Vertical</option><option>1:1 — Square</option><option>16:9 — Landscape</option></select></Setting>
        <Setting label="Visual style"><select className="w-full rounded-lg border border-[#292f37] bg-[#0b0d10] p-2.5 text-xs outline-none"><option>Viral / Dynamic</option><option>Cinematic</option><option>Minimal</option><option>Storytelling</option></select></Setting>
        <Setting label="Voice"><select className="w-full rounded-lg border border-[#292f37] bg-[#0b0d10] p-2.5 text-xs outline-none"><option>Natural English</option><option>Energetic</option><option>Calm storyteller</option></select></Setting>
      </div>
    </div>
  </div>
}

function Setting({label,children}:{label:string;children:React.ReactNode}) {
  return <div className="mt-5"><label className="mb-2 block text-[11px] text-[#747b86]">{label}</label>{children}</div>
}

function ToolPage({title,icon,description,notify}:{title:string;icon:IconName;description:string;notify:(s:string)=>void}) {
  return <div className="fade-in mx-auto max-w-3xl">
    <div className="mb-7"><div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-[#a7f000]/10 text-[#b9ff27]"><Icon name={icon}/></div><h1 className="text-2xl font-bold">{title}</h1><p className="mt-1 text-sm text-[#777f89]">{description}</p></div>
    <div className="card rounded-2xl p-7 text-center sm:p-12">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white/[.04] text-[#a7f000]"><Icon name={icon} size={28}/></div>
      <h2 className="mt-5 text-lg font-semibold">Ready when you are</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#707782]">This demo includes the complete interface and interaction flow. Connect your preferred AI API to make generation real.</p>
      <button onClick={()=>notify("Demo action triggered.")} className="mt-6 rounded-lg bg-[#a7f000] px-5 py-2.5 text-xs font-bold text-black">Get started</button>
    </div>
  </div>
}

function Settings({notify}:{notify:(s:string)=>void}) {
  return <div className="fade-in max-w-3xl"><h1 className="text-2xl font-bold">Settings</h1><p className="mt-1 text-sm text-[#777f89]">Manage your workspace preferences.</p>
    <div className="card mt-7 divide-y divide-[#242831] rounded-xl">
      <div className="p-5"><div className="text-sm font-semibold">Profile</div><div className="mt-4 grid gap-4 sm:grid-cols-2"><input defaultValue="Creator" className="rounded-lg border border-[#292f37] bg-[#0b0d10] p-3 text-sm outline-none"/><input defaultValue="creator@example.com" className="rounded-lg border border-[#292f37] bg-[#0b0d10] p-3 text-sm outline-none"/></div></div>
      <div className="flex items-center justify-between p-5"><div><div className="text-sm font-semibold">Auto-save projects</div><div className="mt-1 text-xs text-[#717984]">Automatically save your edits.</div></div><button onClick={()=>notify("Preference updated.")} className="h-6 w-11 rounded-full bg-[#a7f000] p-1"><span className="ml-auto block h-4 w-4 rounded-full bg-black"/></button></div>
      <div className="flex items-center justify-between p-5"><div><div className="text-sm font-semibold">Email notifications</div><div className="mt-1 text-xs text-[#717984]">Receive updates about generations.</div></div><button onClick={()=>notify("Preference updated.")} className="h-6 w-11 rounded-full bg-[#343a43] p-1"><span className="block h-4 w-4 rounded-full bg-white"/></button></div>
    </div>
  </div>
}

function Support() {
  return <div className="fade-in max-w-3xl"><h1 className="text-2xl font-bold">Support</h1><p className="mt-1 text-sm text-[#777f89]">Need help? We&apos;re here.</p>
    <div className="mt-7 grid gap-4 sm:grid-cols-2"><div className="card rounded-xl p-5"><h2 className="font-semibold">Help center</h2><p className="mt-2 text-sm leading-6 text-[#747b86]">Find answers to common questions and learn how to get the most from CreatorFlow.</p><button className="mt-4 text-xs font-semibold text-[#a7f000]">Browse guides →</button></div><div className="card rounded-xl p-5"><h2 className="font-semibold">Contact support</h2><p className="mt-2 text-sm leading-6 text-[#747b86]">Tell us what went wrong and our team will help you out.</p><button className="mt-4 text-xs font-semibold text-[#a7f000]">Send a message →</button></div></div>
  </div>
}
