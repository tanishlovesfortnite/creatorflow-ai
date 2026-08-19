"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [message,setMessage]=useState(""); const [loading,setLoading]=useState(false);

  async function submit(e:FormEvent){ e.preventDefault(); setLoading(true); setError(""); setMessage("");
    const supabase=createClient();
    const {error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:`${window.location.origin}/auth/callback`}});
    if(error) setError(error.message); else setMessage("Account created. Check your email if confirmation is enabled.");
    setLoading(false);
  }
  return <main className="grid min-h-screen place-items-center bg-[#08090b] px-5"><div className="w-full max-w-md"><div className="mb-8 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#a7f000] text-black">✦</div><h1 className="mt-5 text-2xl font-bold">Create your account</h1><p className="mt-2 text-sm text-[#777f89]">Start with free credits.</p></div><div className="rounded-2xl border border-[#242831] bg-[#101318] p-6"><form onSubmit={submit} className="space-y-4"><label className="block"><span className="mb-2 block text-xs text-[#8a919c]">Email</span><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full rounded-lg border border-[#2b3139] bg-[#0b0d10] p-3 text-sm outline-none"/></label><label className="block"><span className="mb-2 block text-xs text-[#8a919c]">Password</span><input required minLength={8} type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full rounded-lg border border-[#2b3139] bg-[#0b0d10] p-3 text-sm outline-none"/></label>{error&&<p className="rounded-lg bg-red-400/10 p-3 text-xs text-red-300">{error}</p>}{message&&<p className="rounded-lg bg-[#a7f000]/10 p-3 text-xs text-[#c8ff62]">{message}</p>}<button disabled={loading} className="w-full rounded-lg bg-[#a7f000] px-4 py-3 text-sm font-bold text-black disabled:opacity-60">{loading?"Creating...":"Create account"}</button></form><p className="mt-6 text-center text-xs text-[#777f89]">Already have an account? <a href="/login" className="text-[#a7f000]">Sign in</a></p></div></div></main>;
}
