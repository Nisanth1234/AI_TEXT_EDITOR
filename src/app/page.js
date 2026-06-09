"use client";

import { useState } from "react";




export default function Home() {
  const [mode, setmode] = useState("summarize");
  const [tone, settone] = useState("Simple")
  const [target, settarget] = useState("Tamil")
  const [text, settext] = useState("")
  const [output, setOutput] = useState("")
  const [loading, setLoading] = useState("")

  function loadsample() {
    settext("I built a few optimizations to improve the app's performance. The app now loads faster, and users should notice a smoother and more responsive experience. I also added a few small features and improvements to enhance usability.")
  }
  function clear() {
    settext("")
    setOutput("")
  }
  async function oncopy() {
    if (output) return;
    await navigator.clipboard.write(output);
  }
  async function transform() {
    setOutput("");

    try {
      const response = await fetch("/api/transform", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          input: text,
          mode,
          tone: mode === "rewrite" ? tone : undefined,
          target: mode === "translate" ? target : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Request Failed...");
      }

      setOutput(data.output);
      console.log(data.output)
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }
  const MODES = [
    {
      key: "summarize",
      lable: "Summarize"
    },
    {
      key: "rewrite",
      lable: "Rewrite"
    },
    {
      key: "translate",
      lable: "Translate"
    }
  ]
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="mx-auto max-w-4xl px-4 py-10">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">
            AI Text Transformer
          </h1>
          <p className="mt-2 text-zinc-300">
            Summarize, rewrite, and translate
          </p>
        </header>

        {/* Card */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
          {/* Mode buttons + actions */}
          <div className="flex flex-wrap items-center gap-2">
            {
              MODES.map((eachmode) => (
                <button
                  key={eachmode.key}
                  value={eachmode.key}
                  onClick={() => setmode(eachmode.key)}
                  className={[
                    "rounded-full  px-4 py-2 text-sm font-medium  transition",
                    mode == eachmode.key
                      ? " bg-zinc-100  text-zinc-900"
                      : " bg-zinc-800  hover:bg-zinc-700 "
                  ].join(" ")}
                >
                  {eachmode.lable}
                </button>
              ))
            }


            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={loadsample} className="rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-800">
                Load sample
              </button>
              <button
                onClick={clear} className="rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-800">
                Clear
              </button>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {/* Left: Input */}
            <div className="space-y-3">
              <label className="text-sm text-zinc-300">Input</label>
              <textarea
                onChange={(e) => settext(e.target.value)}
                value={text}
                placeholder="Paste your text here…"
                className="h-64 w-full resize-none rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4 text-sm text-zinc-100 outline-none focus:border-zinc-500"
              />

              {/* Tone dropdown (for Rewrite mode) */}

              {mode == "rewrite" && (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-zinc-300">Tone</span>
                  <select className="rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-sm text-zinc-100"
                    onChange={(e) => settone(e.target.value)}
                    value={tone}
                  >

                    <option>Simple</option>
                    <option>Professional</option>
                    <option>Friendly</option>
                    <option>Funny</option>
                  </select>
                </div>
              )}

              {/* Target language (for Translate mode) */}
              {mode == "translate" && (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-zinc-300">Target</span>
                  <select className="rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-sm text-zinc-100"
                    onChange={(e) => settarget(e.target.value)}
                    value={target}>
                    <option>English</option>
                    <option>Tamil</option>
                    <option>Hindi</option>
                    <option>Telugu</option>
                    <option>Malayalam</option>
                    <option>Kannada</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Japanese</option>
                  </select>
                </div>)}

              {/* Transform button */}
              <button
                onClick={transform}
                className="w-full rounded-2xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300">
                {loading ? "Thinking.." : "Transform"}
              </button>
            </div>


            {/* Right: Output */}
            <div className="space-y-3">
              <label className="text-sm text-zinc-300">Output</label>
              <div className="h-64 overflow-auto whitespace-pre-wrap rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4 text-sm text-zinc-100">
                <span className="text-zinc-500">
                  {output
                    ? output
                    : "Your transformed text will appear here."}
                </span>
              </div>
              <button
                onClick={oncopy} className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-800">
                Copy
              </button>
              <p className="text-xs text-zinc-500">
                Tip: Use “Load sample” for quick demos.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-xs text-zinc-500">

        </footer>
      </div>
    </main>
  );
}
