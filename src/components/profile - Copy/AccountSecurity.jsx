import { KeyRound, ShieldCheck, LockKeyhole, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../routes/routePaths";

const AccountSecurity = () => {
  const navigate = useNavigate();

  return (
    <section className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5 sm:p-7">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--nc-primary-soft)] text-[var(--nc-primary)]">
          <ShieldCheck size={21} />
        </div>

        <div>
          <h2 className="font-bold text-[var(--nc-text-primary)]">
            Account Security
          </h2>
          <p className="text-xs text-[var(--nc-text-muted)]">
            Keep your account safe and secure
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-primary)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--nc-primary-soft)] text-[var(--nc-primary)]">
            <LockKeyhole size={19} />
          </div>

          <div>
            <p className="text-sm font-semibold text-[var(--nc-text-primary)]">
              Password
            </p>
            <p className="text-xs text-[var(--nc-text-muted)]">
              Reset your password to keep your account secure.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate(ROUTES.AUTH.RESET_PASSWORD)}
          className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[var(--nc-border)] px-4 py-2.5 text-xs font-bold text-[var(--nc-text-primary)] transition hover:border-[var(--nc-primary)] hover:text-[var(--nc-primary)]"
        >
          <KeyRound size={15} />
          Reset Password
          <ArrowRight size={14} />
        </button>
      </div>
    </section>
  );
};

export default AccountSecurity;
