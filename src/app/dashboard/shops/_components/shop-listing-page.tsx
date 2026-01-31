'use client';
import PageContainer from '@/components/layout/page-container';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import ShopTable from './shop-tables';
import { useShops } from '@/lib/hooks/use-shops';

type TShopListingPage = {
  page: number;
  search: string | null;
  pageLimit: number;
};

export default function ShopListingPage({
  page,
  search,
  pageLimit
}: TShopListingPage) {
  const filters = {
    page,
    limit: pageLimit,
    search
  };

  const { data, isLoading, error } = useShops(filters);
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
            title={`Shop (${data?.total_shops || 0})`}
            description="Manage shops (Server side table functionalities.)"
          />
        </div>
        <Separator />
        <ShopTable
          data={data?.shops || []}
          totalData={data?.total_shops || 0}
        />
      </div>
    </PageContainer>
  );
}
