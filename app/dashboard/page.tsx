"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Brain,
  LogOut,
  Eye,
  MessageSquare,
  Mic,
  Sparkles,
  Activity,
  Cpu,
  Zap,
  Plus,
  Upload,
  BookOpen,
  ArrowRight,
} from "lucide-react";

import { supabase } from "@/lib/supabase";

import { toast, Toaster } from "sonner";

export default function DashboardPage() {
  const router = useRouter();

  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const getSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/auth");
        return;
      }

      setEmail(session.user.email ?? null);
    };

    getSession();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();

    toast.success("Signed out");

    router.push("/");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster />

      <header className="px-6 md:px-10 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="h-9 w-9 rounded-lg flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, #7c3aed, #2563eb)",
            }}
          >
            <Brain className="h-5 w-5 text-white" />
          </div>

          <span className="font-semibold tracking-tight">
            ML Hub
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium border border-border bg-card hover:bg-secondary transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </header>

      <main className="flex-1 px-6 md:px-10 pb-12 max-w-7xl mx-auto w-full">
        {/* Welcome */}
        <section className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
            Welcome back to{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #7c3aed, #2563eb)",
              }}
            >
              ML Hub
            </span>
          </h1>

          <p className="text-muted-foreground">
            Signed in as{" "}
            <span className="font-mono text-foreground">
              {email}
            </span>
          </p>
        </section>
      </main>
    </div>
  );

}