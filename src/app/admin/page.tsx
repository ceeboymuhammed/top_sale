"use client";

import { useState } from "react";
import { CheckCircle2, Lock, RefreshCw } from "lucide-react";

interface AdminRegistration {
  registrationId: string;
  createdAt: string;
  fullName: string;
  email: string;
  whatsapp: string;
  stateOrCountry: string;
  occupation: string;
  amountNgn: string;
  paymentStatus: string;
  paymentReference: string;
  paymentMethod: string;
}

export default function AdminDashboardPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [registrations, setRegistrations] = useState<AdminRegistration[]>([]);
  const [verifyingRef, setVerifyingRef] = useState<string | null>(null);

  async function fetchRegistrations(passKey: string) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/registrations", {
        headers: { "x-admin-password": passKey },
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Access denied.");
        setAuthenticated(false);
      } else {
        setRegistrations(data.registrations || []);
        setAuthenticated(true);
      }
    } catch {
      setErrorMsg("Network error loading registrations.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await fetchRegistrations(password);
  }

  async function markAsPaid(paymentReference: string) {
    setVerifyingRef(paymentReference);
    try {
      const res = await fetch("/api/admin/registrations", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify({
          paymentReference,
          status: "Paid & Verified",
        }),
      });
      if (res.ok) {
        await fetchRegistrations(password);
      }
    } finally {
      setVerifyingRef(null);
    }
  }

  if (!authenticated) {
    return (
      <div className="py-20">
        <div className="mx-auto max-w-md px-4">
          <form
            onSubmit={handleLogin}
            className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-5"
          >
            <div className="flex items-center gap-2.5 text-slate-950">
              <Lock className="h-6 w-6 text-emerald-700" />
              <h1 className="text-2xl font-bold">Admin Registrations</h1>
            </div>
            <p className="text-base text-slate-600">
              Enter your <code>ADMIN_ACCESS_PASSWORD</code> to view leads and
              confirm Access Bank transfers.
            </p>
            {errorMsg && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                {errorMsg}
              </div>
            )}
            <div>
              <label
                htmlFor="adminPass"
                className="block text-sm font-semibold text-slate-900"
              >
                Admin Password
              </label>
              <input
                id="adminPass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 block w-full rounded-lg border border-slate-300 px-4 py-2.5 text-base"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="min-h-[48px] w-full rounded-lg bg-slate-900 px-5 py-2.5 text-base font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
            >
              {loading ? "Checking..." : "Unlock Admin View"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const paidCount = registrations.filter(
    (r) => r.paymentStatus === "Paid & Verified"
  ).length;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-950">
              Registrations &amp; Payment Verification
            </h1>
            <p className="mt-1 text-base text-slate-600">
              Total Leads: <strong>{registrations.length}</strong> • Verified
              Paid: <strong>{paidCount}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => fetchRegistrations(password)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Refresh Sheet Data</span>
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 font-bold text-slate-900">
              <tr>
                <th className="px-4 py-3.5">Participant</th>
                <th className="px-4 py-3.5">WhatsApp / Email</th>
                <th className="px-4 py-3.5">Role &amp; Location</th>
                <th className="px-4 py-3.5">Method / Ref</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {registrations.map((reg) => {
                const isPaid = reg.paymentStatus === "Paid & Verified";
                return (
                  <tr key={reg.paymentReference || reg.registrationId}>
                    <td className="px-4 py-3.5 font-semibold text-slate-950">
                      {reg.fullName}
                    </td>
                    <td className="px-4 py-3.5">
                      <div>{reg.whatsapp}</div>
                      <div className="text-slate-500">{reg.email}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div>{reg.occupation}</div>
                      <div className="text-slate-500">{reg.stateOrCountry}</div>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs">
                      <div>{reg.paymentMethod || "bank_transfer"}</div>
                      <div className="text-slate-600">
                        {reg.paymentReference}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                          isPaid
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {isPaid && <CheckCircle2 className="h-3.5 w-3.5" />}
                        {reg.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      {!isPaid && reg.paymentReference ? (
                        <button
                          type="button"
                          disabled={verifyingRef === reg.paymentReference}
                          onClick={() => markAsPaid(reg.paymentReference)}
                          className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
                        >
                          {verifyingRef === reg.paymentReference
                            ? "Updating..."
                            : "Mark Paid & Verified"}
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">Confirmed</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}