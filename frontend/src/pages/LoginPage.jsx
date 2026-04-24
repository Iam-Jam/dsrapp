/* ChatGPT note: This file belongs to the login area.
   Later we will connect this to the PHP authentication API.
*/

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="panel-card w-full max-w-md rounded-[2rem] p-8">
        <h2 className="text-3xl font-bold">Login</h2>
        <p className="mt-2 text-sm text-slate-600">
          Cashiers, managers, admins, and auditors will sign in here.
        </p>

        <div className="mt-6 space-y-4">
          <input className="w-full rounded-2xl border border-orange-200 px-4 py-3" placeholder="Username or email" />
          <input className="w-full rounded-2xl border border-orange-200 px-4 py-3" placeholder="Password" type="password" />
          <button className="w-full rounded-2xl bg-brand-clay px-4 py-3 font-bold text-white">
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
