import { ServicePage, serviceMetadata } from '@/components/ServicePage';
import { warehouseStorage } from '@/content/services/warehouse-storage';

export const metadata = serviceMetadata(warehouseStorage);

export default function WarehouseStoragePage() {
  return <ServicePage content={warehouseStorage} />;
}
