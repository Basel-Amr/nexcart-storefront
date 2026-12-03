import { useState } from "react";
import { Pencil, Save, X, UserRound } from "lucide-react";
import ProfileField from "./ProfileField";

const PersonalInfoSection = ({ profile, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profile);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSave = () => {
    onSave(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  return (
    <section
      className="
      rounded-2xl border border-[var(--nc-border)]
      bg-[var(--nc-bg-card)] p-5 sm:p-7
    "
    >
      <div className="mb-7 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--nc-primary-soft)] text-[var(--nc-primary)]">
            <UserRound size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[var(--nc-text-primary)]">
              Personal Information
            </h2>
            <p className="text-xs text-[var(--nc-text-muted)]">
              Manage your personal details
            </p>
          </div>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 rounded-lg border border-[var(--nc-border)] px-3 py-2 text-xs font-semibold text-[var(--nc-text-secondary)] transition hover:border-[var(--nc-primary)] hover:text-[var(--nc-primary)]"
          >
            <Pencil size={14} />
            Edit
          </button>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <ProfileField
          label="Username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          disabled={!isEditing}
          required
        />

        <ProfileField
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          disabled={!isEditing}
          required
        />

        <ProfileField
          label="Phone Number"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          disabled={!isEditing}
        />

        <ProfileField
          label="Date of Birth"
          name="dateOfBirth"
          type="date"
          value={formData.dateOfBirth}
          onChange={handleChange}
          disabled={!isEditing}
        />

        <div className="space-y-2">
          <label
            htmlFor="gender"
            className="block text-sm font-semibold text-[var(--nc-text-secondary)]"
          >
            Gender
          </label>

          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            disabled={!isEditing}
            className="
              w-full rounded-xl border border-[var(--nc-border)]
              bg-[var(--nc-bg-primary)] px-4 py-3 text-sm
              text-[var(--nc-text-primary)] outline-none
              focus:border-[var(--nc-primary)]
              disabled:opacity-60
            "
          >
            <option value="">Prefer not to say</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <ProfileField
            label="About Me"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            disabled={!isEditing}
            placeholder="Tell us something about yourself..."
            multiline
          />
        </div>
      </div>

      {isEditing && (
        <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[var(--nc-border)] pt-5">
          <button
            type="button"
            onClick={handleCancel}
            className="flex items-center gap-2 rounded-xl border border-[var(--nc-border)] px-5 py-2.5 text-sm font-semibold text-[var(--nc-text-secondary)] hover:bg-[var(--nc-bg-hover)]"
          >
            <X size={16} />
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={!formData.username.trim() || !formData.email.trim()}
            className="flex items-center gap-2 rounded-xl bg-[var(--nc-primary)] px-5 py-2.5 text-sm font-bold text-[#071521] transition hover:brightness-110 disabled:opacity-50"
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      )}
    </section>
  );
};

export default PersonalInfoSection;
