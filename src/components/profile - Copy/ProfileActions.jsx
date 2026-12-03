import { LogOut } from "lucide-react";

const ProfileActions = ({ onLogout, isLoggingOut = false }) => {
  return (
    <section className="rounded-2xl border border-[var(--nc-error)]/20 bg-[var(--nc-bg-card)] p-5 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-bold text-[var(--nc-text-primary)]">Sign Out</h2>

          <p className="mt-1 text-xs text-[var(--nc-text-muted)]">
            Sign out of your NexCart account on this device.
          </p>
        </div>

        <button
          type="button"
          onClick={onLogout}
          disabled={isLoggingOut}
          className="
            flex items-center justify-center gap-2
            rounded-xl border border-[var(--nc-error)]/30
            px-5 py-3 text-sm font-bold
            text-[var(--nc-error)]
            transition-all duration-200
            hover:bg-[var(--nc-error)]/10
            disabled:cursor-not-allowed disabled:opacity-50
          "
        >
          <LogOut size={17} />
          {isLoggingOut ? "Signing Out..." : "Logout"}
        </button>
      </div>
    </section>
  );
};

export default ProfileActions;
