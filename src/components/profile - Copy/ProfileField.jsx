const ProfileField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
  multiline = false,
  required = false,
}) => {
  const sharedClasses = `
    w-full rounded-xl border border-[var(--nc-border)]
    bg-[var(--nc-bg-primary)]
    px-4 py-3 text-sm
    text-[var(--nc-text-primary)]
    placeholder:text-[var(--nc-text-muted)]
    outline-none transition-all duration-200
    focus:border-[var(--nc-primary)]
    focus:ring-2 focus:ring-[var(--nc-primary-soft)]
    disabled:opacity-60 disabled:cursor-not-allowed
  `;

  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-(--nc-text-secondary]"
      >
        {label}
        {required && <span className="text-(--nc-error)"> *</span>}
      </label>

      {multiline ? (
        <textarea
          id={name}
          name={name}
          value={value ?? ""}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          rows={4}
          className={`${sharedClasses} resize-y`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value ?? ""}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={sharedClasses}
        />
      )}
    </div>
  );
};

export default ProfileField;
