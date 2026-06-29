import LoginForm from "./components/LoginForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#060b16] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/40 sm:p-12">
          <div className="flex flex-col gap-6 sm:gap-8">
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-500/10 text-3xl font-black text-cyan-300 ring-1 ring-cyan-500/20">
                A
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">ArabSurgQBank</p>
                <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  ArabSurgQBank
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                  Secure login to the Arab Board General Surgery Question Bank. Study smarter with professional exam prep tools, progress analytics, and targeted review.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/20 sm:p-10">
              <LoginForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
