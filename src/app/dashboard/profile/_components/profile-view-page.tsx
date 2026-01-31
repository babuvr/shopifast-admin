import PageContainer from '@/components/layout/page-container';
import ProfileCreateForm from './profile-create-form';

export default function ProfileViewPage() {
  return (
    <PageContainer>
      <div className="space-y-4">
        <h2 className="mb-12 mt-4 text-3xl font-medium">
          Personal Account Settings
        </h2>

        <hr className="mb-8 w-full" />

        <ProfileCreateForm />
      </div>
    </PageContainer>
  );
}
