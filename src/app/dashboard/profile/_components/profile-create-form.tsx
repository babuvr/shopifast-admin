'use client';
import { useUser } from '@clerk/nextjs';
import SettingsCard from './settings-card';

const ProfileCreateForm = () => {
  const { user } = useUser();
  const name = user?.fullName;
  const email = user?.emailAddresses[0]?.emailAddress;
  const avatar = user?.imageUrl;

  return (
    <>
      <SettingsCard
        type="input"
        title="Your Email"
        summary="This is your email address."
        hint="This value cannot be changed. It's your unique identifier."
        inputDisabled
        inputValue={email}
      />

      <SettingsCard
        type="input"
        title="Your Name"
        summary="This is your first and last name."
        hint="You can change your name in your Clerk."
        inputDisabled
        inputValue={name}
      />

      <SettingsCard
        type="avatar"
        title="Your Avatar"
        summary="This is your avatar."
        avatarFallback={name}
        avatarSrc={avatar}
        hint={
          <>
            You can change your avatar on{' '}
            <a
              href="https://dashboard.clerk.com/"
              rel="noopener"
              target="_blank"
              className="inline-flex items-center gap-x-1 text-blue-500 underline-offset-4 hover:underline"
            >
              Clerk
            </a>
          </>
        }
      />
    </>
  );
};

export default ProfileCreateForm;
