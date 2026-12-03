import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuth } from "../../context/AuthContext";
// Routes
import { ROUTES } from "../../routes/routePaths";

// Data
import { getInitialProfile } from "../../data/profile";

// Profile Components
import ProfileHeader from "../../components/profile/ProfileHeader";
import PersonalInfoSection from "../../components/profile/PersonalInfoSection";
import AddressSection from "../../components/profile/AddressSection";
import AccountSecurity from "../../components/profile/AccountSecurity";
import ProfileActions from "../../components/profile/ProfileActions";
import ProfileAvatar from "../../components/profile/ProfileAvatar";
import ProfileContent from "../../components/profile/ProfileContent";
import ProfileField from "../../components/profile/ProfileField";
import ProfileOverview from "../../components/profile/ProfileOverview";
import ProfileSidebar from "../../components/profile/ProfileSidebar";
import AddressCard from "../../components/profile/AddressCard";
import AddressForm from "../../components/profile/AddressForm";

/**
 * NexCart - Customer Profile Page
 *
 * Responsibilities:
 * - Display authenticated customer information.
 * - Allow editing personal details.
 * - Manage delivery addresses.
 * - Provide account security actions.
 * - Handle logout through AuthContext.
 *
 * Profile updates are currently local UI state only.
 * Connect the save handlers to the profile API when
 * the backend update endpoints are confirmed.
 */

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(() => getInitialProfile(user));

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Synchronize profile whenever AuthContext user changes.
  useEffect(() => {
    setProfile((current) => ({
      ...getInitialProfile(user),
      dateOfBirth: current.dateOfBirth,
      gender: current.gender,
      bio: current.bio,
    }));
  }, [user]);

  const handleProfileSave = (updatedProfile) => {
    setProfile((current) => ({
      ...current,
      ...updatedProfile,
    }));

    toast.info(
      "Changes are currently saved in this page only. API integration is pending.",
    );
  };

  const handleAvatarChange = ({ previewUrl }) => {
    setProfile((current) => ({
      ...current,
      avatar: previewUrl,
    }));

    toast.info("Avatar preview updated. Upload API integration is pending.");
  };

  const handleAddressesChange = (addresses) => {
    setProfile((current) => ({
      ...current,
      addresses,
    }));

    toast.info(
      "Address changes are currently local. API integration is pending.",
    );
  };

  const handleLogout = async () => {
    if (isLoggingOut) return;

    try {
      setIsLoggingOut(true);
      await logout();

      toast.success("You have been logged out successfully.");

      navigate(ROUTES.AUTH.LOGIN, { replace: true });
    } catch {
      toast.error("Unable to log out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--nc-bg-primary)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Page heading */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--nc-primary)]">
            My Account
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-[var(--nc-text-primary)]">
            My Profile
          </h1>

          <p className="max-w-xl text-sm leading-6 text-[var(--nc-text-secondary)]">
            Manage your personal information, delivery addresses, and account
            security in one place.
          </p>
        </div>

        {/* Customer overview */}
        <ProfileHeader profile={profile} onAvatarChange={handleAvatarChange} />

        {/* Personal information */}
        <PersonalInfoSection profile={profile} onSave={handleProfileSave} />

        {/* Delivery addresses */}
        <AddressSection
          addresses={profile.addresses}
          onChange={handleAddressesChange}
        />

        {/* Security */}
        <AccountSecurity />

        {/* Logout */}
        <ProfileActions onLogout={handleLogout} isLoggingOut={isLoggingOut} />
      </div>
    </main>
  );
};

export default ProfilePage;
