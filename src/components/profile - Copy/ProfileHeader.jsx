import { BadgeCheck, CalendarDays } from "lucide-react";
import ProfileAvatar from "./ProfileAvatar";
import { formatMemberSince } from "../../data/profile";

const ProfileHeader = ({ profile, onAvatarChange }) => {
  return (
    <section
      className="
      relative overflow-hidden rounded-2xl
      border border-(--nc-border)
      bg-(--nc-bg-card) p-6 sm:p-8
    "
    >
      <div
        className="
        pointer-events-none absolute -right-20 -top-24
        h-64 w-64 rounded-full
        bg-(--nc-primary-soft) blur-3xl
      "
      />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
        <ProfileAvatar
          username={profile.username}
          avatar={profile.avatar}
          onAvatarChange={onAvatarChange}
          editable
        />

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-(--nc-text-primary)                  ">
              {profile.username || "Your Profile"}
            </h1>

            {profile.isVerified && (
              <BadgeCheck
                size={20}
                className="text-(--nc-success)"
                aria-label="Verified account"
              />
            )}
          </div>

          <p className="text-sm text-(--nc-text-secondary)">{profile.email}</p>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-(--nc-primary-soft) px-3 py-1 font-semibold capitalize text-(--nc-primary)">
              {profile.role}
            </span>

            <span className="flex items-center gap-1.5 text-(--nc-text-muted)">
              <CalendarDays size={14} />
              Member since {formatMemberSince(profile.createdAt)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileHeader;
