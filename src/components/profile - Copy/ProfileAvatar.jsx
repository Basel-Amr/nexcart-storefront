import { Camera, UserRound } from "lucide-react";
import { getUserInitials } from "../../data/profile";

const ProfileAvatar = ({
  username,
  avatar,
  onAvatarChange,
  editable = false,
}) => {
  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) return;

    // Limit avatar uploads to 5 MB.
    if (file.size > 5 * 1024 * 1024) {
      event.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    onAvatarChange?.({ file, previewUrl });
    event.target.value = "";
  };

  return (
    <div className="relative h-24 w-24 shrink-0">
      <div
        className="
        flex h-full w-full items-center justify-center
        overflow-hidden rounded-full
        border-4 border-(--nc-bg-card)
        bg-(--nc-primary-soft)
        text-2xl font-bold text-(--nc-primary)
        shadow-lg
      "
      >
        {avatar ? (
          <img
            src={avatar}
            alt={`${username}'s avatar`}
            className="h-full w-full object-cover"
          />
        ) : (
          getUserInitials(username)
        )}
      </div>

      {editable && (
        <label
          className="
            absolute bottom-0 right-0
            flex h-9 w-9 cursor-pointer
            items-center justify-center
            rounded-full border-2
            border-(--nc-bg-primary)
            bg-(--nc-primary)
            text-[#071521]
            shadow-md transition-transform
            hover:scale-110
          "
          title="Change profile picture"
        >
          <Camera size={16} />

          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={handleFileChange}
          />
        </label>
      )}
    </div>
  );
};

export default ProfileAvatar;
