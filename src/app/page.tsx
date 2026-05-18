import Image from "next/image";
import { ArrowRight, Check, Terminal } from "lucide-react";

const recordedItems = [
  "Intent",
  "Tool calls",
  "stdout and stderr",
  "Package snapshots",
  "Database scopes",
  "Rollback path",
];

const flow = [
  {
    step: "1",
    title: "Checkpoint",
    text: "Mark the state before an agent touches files, packages, or data.",
    command: 'agit checkpoint "before auth refactor"',
  },
  {
    step: "2",
    title: "Run with intent",
    text: "Attach the reason, command output, and risk level to the work.",
    command: 'agit exec --intent "fix failing tests" -- npm test',
  },
  {
    step: "3",
    title: "Prove or revert",
    text: "Show what happened, then roll back the session when needed.",
    command: "agit prove latest",
  },
];

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const publicAsset = (path: string) => `${basePath}${path}`;

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#151515]">
      <Header />
      <Hero />
      <Comparison />
      <Workflow />
      <Install />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="border-b border-[#151515]/10 bg-[#f7f5ef]/92 px-5 py-4 backdrop-blur md:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-5">
        <a href="#" className="flex items-center gap-3" aria-label="Agit home">
          <Image
            src={publicAsset("/agit-logo.png")}
            alt=""
            width={34}
            height={34}
            className="rounded-md border border-[#151515]/10 bg-white"
            priority
          />
          <span className="text-sm font-semibold tracking-tight">Agit</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-[#5d5a53] md:flex">
          <a href="#why" className="hover:text-[#151515]">
            Why
          </a>
          <a href="#workflow" className="hover:text-[#151515]">
            Workflow
          </a>
          <a href="#install" className="hover:text-[#151515]">
            Install
          </a>
        </nav>
        <a
          href="https://github.com/beamroll/agit"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#151515]/15 bg-white px-4 text-sm font-semibold transition hover:border-[#151515]/35"
        >
          GitHub
          <ArrowRight size={16} strokeWidth={2.1} />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#747068]">
            Reversibility for agent work
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl">
            Undo and prove AI agent work.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5b5750] md:text-xl">
            Git shows what files changed. Agit records the surrounding work:
            intent, commands, evidence, risk, and the path back.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#install"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#151515] px-5 text-sm font-semibold text-white transition hover:bg-[#2a2925]"
            >
              Install Agit
              <ArrowRight size={17} strokeWidth={2.2} />
            </a>
            <a
              href="#why"
              className="inline-flex h-12 items-center justify-center rounded-md border border-[#151515]/15 bg-white px-5 text-sm font-semibold transition hover:border-[#151515]/35"
            >
              See why it exists
            </a>
          </div>
        </div>

        <div className="rounded-lg border border-[#151515]/10 bg-[#151515] p-4 text-white shadow-[0_28px_80px_rgba(21,21,21,0.16)]">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f06a4a]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f1b44c]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#9bdc4f]" />
            </div>
            <span className="font-mono text-xs text-white/45">latest session</span>
          </div>
          <div className="mt-5 space-y-3 font-mono text-sm">
            <CodeLine command='agit checkpoint "before deploy fix"' />
            <CodeLine command='agit exec --intent "repair CI" -- npm test' />
            <CodeLine command="agit prove latest" />
          </div>
          <div className="mt-6 grid gap-2 text-sm sm:grid-cols-3">
            <Status label="intent" value="recorded" />
            <Status label="proof" value="attached" />
            <Status label="rollback" value="ready" />
          </div>
        </div>
      </div>
    </section>
  );
}

function CodeLine({ command }: { command: string }) {
  return (
    <p className="rounded-md bg-white/[0.07] px-4 py-3 text-white/78">
      <span className="text-[#9bdc4f]">$</span> {command}
    </p>
  );
}

function Status({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-white/10 px-3 py-3">
      <p className="font-mono text-xs text-white/42">{label}</p>
      <p className="mt-1 font-semibold text-white">{value}</p>
    </div>
  );
}

function Comparison() {
  return (
    <section id="why" className="border-y border-[#151515]/10 bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#747068]">
            The gap
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Git is not enough when agents run tools.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <article className="rounded-lg border border-[#151515]/10 p-6">
            <p className="text-sm font-semibold text-[#747068]">Git records</p>
            <h3 className="mt-4 text-2xl font-semibold">The file diff</h3>
            <p className="mt-4 leading-7 text-[#5b5750]">
              Good for reviewing code changes, but it misses commands, outputs,
              package mutations, data snapshots, and agent intent.
            </p>
          </article>
          <article className="rounded-lg border border-[#151515]/10 bg-[#f7f5ef] p-6">
            <p className="text-sm font-semibold text-[#747068]">Agit records</p>
            <h3 className="mt-4 text-2xl font-semibold">The work session</h3>
            <p className="mt-4 leading-7 text-[#5b5750]">
              A small audit trail that explains what the agent tried, what
              happened, and how to get back to a known state.
            </p>
          </article>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {recordedItems.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-md border border-[#151515]/10 px-4 py-3">
              <Check size={17} strokeWidth={2.2} className="text-[#4f7d23]" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section id="workflow" className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#747068]">
            Workflow
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Add one safety layer to the agent loop.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {flow.map((item) => (
            <article key={item.step} className="rounded-lg border border-[#151515]/10 bg-white p-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#151515] text-sm font-semibold text-white">
                {item.step}
              </span>
              <h3 className="mt-6 text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 min-h-20 leading-7 text-[#5b5750]">{item.text}</p>
              <p className="mt-6 overflow-hidden text-ellipsis whitespace-nowrap rounded-md bg-[#f1eee7] px-4 py-3 font-mono text-sm text-[#45413b]">
                $ {item.command}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Install() {
  return (
    <section id="install" className="bg-[#151515] px-5 py-20 text-white md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/48">
            Quick start
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Start with a checkpoint.
          </h2>
          <p className="mt-5 max-w-xl leading-8 text-white/62">
            Use Agit before risky autonomous work, then keep proof and rollback
            attached to the same session.
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-4">
            <Terminal size={17} strokeWidth={2.2} className="text-[#9bdc4f]" />
            <span className="font-mono text-xs text-white/48">terminal</span>
          </div>
          <div className="mt-4 space-y-3 font-mono text-sm">
            <CodeLine command="npm install -g @beamroll/agit" />
            <CodeLine command="agit init" />
            <CodeLine command='agit checkpoint "before agent work"' />
            <CodeLine command="agit prove latest" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#151515]/10 bg-[#f7f5ef] px-5 py-8 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-[#5b5750] md:flex-row md:items-center md:justify-between">
        <p>Agit records the work around the diff.</p>
        <div className="flex gap-5">
          <a href="#why" className="hover:text-[#151515]">
            Why
          </a>
          <a href="#install" className="hover:text-[#151515]">
            Install
          </a>
          <a href="https://github.com/beamroll/agit" className="hover:text-[#151515]">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
