"use client";

import { useState } from "react";

type Video = { id:string; title:string; status:string; created_at:string };

export default function DashboardClient({email,credits,videos}:{email:string;credits:number;videos:Video[]}) {
  const [prompt,setPrompt]=useState("");
  const [busy,setBusy]=useState(false);
  const [items,setItems]=useState(videos);
  const [msg,setMsg]=useState("");

  async function generate(){
    if(!prompt.trim()) return setMsg("Write a prompt first.");
    setBusy(true); setMsg("");
    const r=await fetch("/api/generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt})});
    const data=await r.json();
    if(!r.ok) setMsg(data.error||"Generation failed.");
    else { setMsg("Generation started. Refresh in a few seconds."); setPrompt(""); setItems(v=>[{id:data.id,title:prompt,status:"processing",created_at:new Date().toISOString()},...v]); }
    setBusy(false);
  }

  async function buy(pack:string){
    const r=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack})});
    const data=await r.json();
    if(data.url) window.location.href=data.url; else setMsg(data.error||"Checkout failed.");
  }

  return <main className="min-h-screen bg-[#08090b] text-white">
    <header className="flex h-16 items-center justify-between border-b border-[#242831] px-5 sm:px-8"><div className="font-bold">CreatorFlow <span className="text-[#a7f000]">AI</span></div><div className="flex items-center gap-3 text-xs"><span className="rounded-full border border-[#2b3139] px-3 py-2">{credits} credits</span><span className="hidden text-[#737a85] sm:block">{email}</span><button onClick={()=>fetch("/auth/signout",{method:"POST"}).then(()=>location.href="/login")} className="text-[#a7f000]">Sign out</button></div></header>
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <div className="mb-8"><h1 className="text-3xl font-bold">Create your next video</h1><p className="mt-2 text-sm text-[#777f89]">AI generation, persistent storage, downloads and credit billing.</p></div>
      <section className="rounded-2xl border border-[#2b3139] bg-[#101318] p-5 sm:p-7">
        <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="A cinematic 30-second short about a mysterious abandoned hotel..." className="min-h-40 w-full resize-none bg-transparent text-sm outline-none placeholder:text-[#555d68]"/>
        <div className="flex flex-col gap-3 border-t border-[#242831] pt-4 sm:flex-row sm:items-center sm:justify-between"><span className="text-xs text-[#6f7680]">Cost: <b className="text-[#a7f000]">8 credits</b></span><button disabled={busy} onClick={generate} className="rounded-lg bg-[#a7f000] px-5 py-2.5 text-xs font-bold text-black disabled:opacity-60">{busy?"Starting...":"Generate video"}</button></div>
      </section>
      {msg&&<div className="mt-4 rounded-lg border border-[#2b3139] bg-[#101318] p-3 text-xs text-[#aeb4bd]">{msg}</div>}

      <section className="mt-8"><div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Your videos</h2><button onClick={()=>location.reload()} className="text-xs text-[#a7f000]">Refresh</button></div><div className="overflow-hidden rounded-xl border border-[#242831] bg-[#101318]">
        {items.length===0?<div className="p-8 text-center text-sm text-[#6f7680]">No videos yet.</div>:items.map(v=><div key={v.id} className="flex items-center gap-4 border-b border-[#20252d] p-4 last:border-0"><div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white/[.04]">▶</div><div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{v.title}</div><div className="mt-1 text-[11px] text-[#6d7480]">{v.status} · {new Date(v.created_at).toLocaleString()}</div></div>{v.status==="ready"?<a href={`/api/videos/${v.id}/download`} className="rounded-lg border border-[#343a43] px-3 py-2 text-xs hover:bg-white/[.04]">Download</a>:<span className="text-xs text-[#6d7480]">Processing…</span>}</div>)}
      </div></section>

      <section className="mt-8"><h2 className="mb-4 font-semibold">Buy credits</h2><div className="grid gap-4 md:grid-cols-3">{[["starter","80","$9"],["creator","250","$19"],["pro","700","$49"]].map(([id,cost,price])=><div key={id} className="rounded-xl border border-[#242831] bg-[#101318] p-5"><div className="text-sm font-semibold capitalize">{id}</div><div className="mt-3 text-2xl font-bold">{cost}<span className="ml-1 text-sm font-normal text-[#737a85]">credits</span></div><div className="mt-1 text-xs text-[#737a85]">{price} one-time</div><button onClick={()=>buy(id)} className="mt-5 w-full rounded-lg bg-[#a7f000] px-4 py-2.5 text-xs font-bold text-black">Buy credits</button></div>)}</div></section>
    </div>
  </main>
}
