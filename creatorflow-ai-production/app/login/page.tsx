"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true); setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    else window.location.href = "/dashboard";
    setLoading(false);
  }

  return <AuthShell title="Welcome back" subtitle="Sign in to continue creating.">
    <form onSubmit={submit} className="space-y-4">
      <Input label="Email" type="email" value={email} onChange={setEmail} />
      <Input label="Password" type="password" value={password} onChange={setPassword} />
      {error && <p className="rounded-lg bg-red-400/10 p-3 text-xs text-red-300">{error}</p>}
      <button disabled={loading} className="w-full rounded-lg bg-[#a7f000] px-4 py-3 text-sm font-bold text-black disabled:opacity-60">{loading ? "Signing in..." : "Sign in"}</button>
    </form>
    <p className="mt-6 text-center text-xs text-[#777f89]">No account? <a href="/signup" className="text-[#a7f000]">Create one</a></p>
  </AuthShell>;
}

function Input({label,type,value,onChange}:{label:string;type:string;value:string;onChange:(v:string)=>void}) {
  return <label className="block"><span className="mb-2 block text-xs text-[#8a919c]">{label}</span><input required type={type} value={value} onChange={e=>onChange(e.target.value)} className="w-full rounded-lg border border-[#2b3139] bg-[#0b0d10] p-3 text-sm outline-none focus:border-[#67717c]"/></label>
}

function AuthShell({title,subtitle,children}:{title:string;subtitle:string;children:React.ReactNode}) {
  return <main className="grid min-h-screen place-items-center bg-[#08090b] px-5"><div className="w-full max-w-md"><div className="mb-8 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#a7f000] text-black">✦</div><h1 className="mt-5 text-2xl font-bold">{title}</h1><p className="mt-2 text-sm text-[#777f89]">{subtitle}</p></div><div className="rounded-2xl border border-[#242831] bg-[#101318] p-6">{children}</div></div></main>
}
