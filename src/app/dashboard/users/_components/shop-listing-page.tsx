'use client';
import PageContainer from '@/components/layout/page-container';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import UserTable from './user-tables';
import { useUsers } from '@/lib/hooks/use-users';

type TUserListingPage = {
  page: number;
  search: string | null;
  pageLimit: number;
  role: string | null;
};

export default function UserListingPage({
  page,
  search,
  pageLimit,
  role
}: TUserListingPage) {
  const filters = {
    page,
    limit: pageLimit,
    search,
    role
  };

  const { data, isLoading, error } = useUsers(filters);
  if (error) {
    return (
      <PageContainer scrollable>
        <div>{error.message}</div>
      </PageContainer>
    );
  }

  return (
    <PageContainer scrollable>
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <Heading
            title={`User (${data?.total_users || 0})`}
            description="Manage users (Server side table functionalities.)"
          />
        </div>
        <Separator />
        <UserTable
          data={data?.users || []}
          totalData={data?.total_users || 0}
        />
      </div>
    </PageContainer>
  );
}
