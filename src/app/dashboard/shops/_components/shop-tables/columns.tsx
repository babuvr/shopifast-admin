'use client';
import { Checkbox } from '@/components/ui/checkbox';
import { Shop } from '@/constants/data';
import { ColumnDef } from '@tanstack/react-table';
import { CellAction } from './cell-action';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

interface DomainCellProps {
  data: Shop;
}

const DomainCell: React.FC<DomainCellProps> = ({ data }: { data: Shop }) => {

  return (
    <Link 
      href={`https://${data.domain}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 hover:underline"
    >
      {data.domain}
      <ExternalLink className="h-4 w-4" />
    </Link>
  );
};

export const columns: ColumnDef<Shop>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false
  },

  {
    accessorKey: 'shopData.domain',
    header: 'Shop Domain',
    cell: ({ row }) => <DomainCell data={row.original} />
  },
  {
    accessorKey: 'isActive',
    header: 'Active'
  },
  {
    accessorKey: 'createdAt',
    header: 'Created At'
  },
  {
    id: 'actions',
    cell: ({ row }) => <CellAction data={row.original} />
  }
];
