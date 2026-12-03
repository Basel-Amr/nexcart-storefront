import { useState } from "react";
import { MapPin, Plus, Pencil, Trash2, Star, X, Save } from "lucide-react";
import ProfileField from "./ProfileField";

const emptyAddress = {
  country: "",
  city: "",
  street: "",
  building: "",
  postalCode: "",
  defaultAddress: false,
};

const AddressSection = ({ addresses = [], onChange }) => {
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState(emptyAddress);

  const openNewAddress = () => {
    setFormData({ ...emptyAddress });
    setEditingIndex("new");
  };

  const openEditAddress = (index) => {
    setFormData({ ...addresses[index] });
    setEditingIndex(index);
  };

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const saveAddress = (event) => {
    event.preventDefault();

    if (
      !formData.country.trim() ||
      !formData.city.trim() ||
      !formData.street.trim()
    )
      return;

    let updatedAddresses = [...addresses];

    if (formData.defaultAddress) {
      updatedAddresses = updatedAddresses.map((address) => ({
        ...address,
        defaultAddress: false,
      }));
    }

    if (editingIndex === "new") {
      updatedAddresses.push(formData);
    } else {
      updatedAddresses[editingIndex] = formData;
    }

    // Make the first address default if no default exists.
    if (!updatedAddresses.some((address) => address.defaultAddress)) {
      updatedAddresses[0] = {
        ...updatedAddresses[0],
        defaultAddress: true,
      };
    }

    onChange(updatedAddresses);
    setEditingIndex(null);
  };

  const deleteAddress = (index) => {
    const updatedAddresses = addresses.filter((_, i) => i !== index);

    if (addresses[index]?.defaultAddress && updatedAddresses.length > 0) {
      updatedAddresses[0].defaultAddress = true;
    }

    onChange(updatedAddresses);
  };

  const setDefaultAddress = (index) => {
    onChange(
      addresses.map((address, i) => ({
        ...address,
        defaultAddress: i === index,
      })),
    );
  };

  return (
    <section className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5 sm:p-7">
      <div className="mb-7 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--nc-primary-soft)] text-[var(--nc-primary)]">
            <MapPin size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[var(--nc-text-primary)]">
              My Addresses
            </h2>
            <p className="text-xs text-[var(--nc-text-muted)]">
              Manage your delivery locations
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewAddress}
          className="flex items-center gap-2 rounded-lg bg-[var(--nc-primary-soft)] px-3 py-2 text-xs font-bold text-[var(--nc-primary)] hover:brightness-110"
        >
          <Plus size={15} />
          Add Address
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--nc-border)] py-10 text-center">
          <MapPin
            size={30}
            className="mx-auto mb-3 text-[var(--nc-text-muted)]"
          />
          <p className="font-semibold text-[var(--nc-text-primary)]">
            No addresses yet
          </p>
          <p className="mt-1 text-xs text-[var(--nc-text-muted)]">
            Add an address for a faster checkout experience.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {addresses.map((address, index) => (
            <article
              key={`${address.street}-${address.building}-${index}`}
              className={`rounded-xl border p-4 transition ${
                address.defaultAddress
                  ? "border-[var(--nc-primary)] bg-[var(--nc-primary-soft)]"
                  : "border-[var(--nc-border)] bg-[var(--nc-bg-primary)]"
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin size={17} className="text-[var(--nc-primary)]" />
                  <span className="text-sm font-bold text-[var(--nc-text-primary)]">
                    Address {index + 1}
                  </span>
                </div>

                {address.defaultAddress && (
                  <span className="rounded-full bg-[var(--nc-primary)] px-2 py-1 text-[10px] font-bold text-[#071521]">
                    DEFAULT
                  </span>
                )}
              </div>

              <p className="text-sm font-semibold text-[var(--nc-text-primary)]">
                {address.street}
              </p>

              <p className="mt-1 text-xs leading-6 text-[var(--nc-text-secondary)]">
                {address.building && `Building ${address.building}, `}
                {address.city}, {address.country}
                {address.postalCode && ` - ${address.postalCode}`}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--nc-border)] pt-3">
                <button
                  type="button"
                  onClick={() => openEditAddress(index)}
                  className="flex items-center gap-1 text-xs font-semibold text-[var(--nc-text-secondary)] hover:text-[var(--nc-primary)]"
                >
                  <Pencil size={13} />
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteAddress(index)}
                  className="flex items-center gap-1 text-xs font-semibold text-[var(--nc-error)]"
                >
                  <Trash2 size={13} />
                  Delete
                </button>

                {!address.defaultAddress && (
                  <button
                    type="button"
                    onClick={() => setDefaultAddress(index)}
                    className="ml-auto flex items-center gap-1 text-xs font-semibold text-[var(--nc-primary)]"
                  >
                    <Star size={13} />
                    Set Default
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {editingIndex !== null && (
        <div className="mt-6 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-primary)] p-5">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-bold text-[var(--nc-text-primary)]">
              {editingIndex === "new" ? "Add New Address" : "Edit Address"}
            </h3>

            <button
              type="button"
              onClick={() => setEditingIndex(null)}
              aria-label="Close address form"
              className="text-[var(--nc-text-muted)] hover:text-[var(--nc-error)]"
            >
              <X size={19} />
            </button>
          </div>

          <form onSubmit={saveAddress} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <ProfileField
                label="Country"
                name="country"
                value={formData.country}
                onChange={updateField}
                required
              />
              <ProfileField
                label="City"
                name="city"
                value={formData.city}
                onChange={updateField}
                required
              />
              <ProfileField
                label="Street"
                name="street"
                value={formData.street}
                onChange={updateField}
                required
              />
              <ProfileField
                label="Building"
                name="building"
                value={formData.building}
                onChange={updateField}
              />
              <ProfileField
                label="Postal Code"
                name="postalCode"
                value={formData.postalCode}
                onChange={updateField}
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-[var(--nc-text-secondary)]">
              <input
                type="checkbox"
                name="defaultAddress"
                checked={formData.defaultAddress}
                onChange={updateField}
                className="accent-[var(--nc-primary)]"
              />
              Set as my default address
            </label>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingIndex(null)}
                className="rounded-lg border border-[var(--nc-border)] px-4 py-2 text-sm text-[var(--nc-text-secondary)]"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-[var(--nc-primary)] px-4 py-2 text-sm font-bold text-[#071521]"
              >
                <Save size={15} />
                Save Address
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};

export default AddressSection;
