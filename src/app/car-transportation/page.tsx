import { ServicePage, serviceMetadata } from '@/components/ServicePage';
import { carTransportation } from '@/content/services/car-transportation';

export const metadata = serviceMetadata(carTransportation);

export default function CarTransportationPage() {
  return <ServicePage content={carTransportation} />;
}
