import { ServicePage, serviceMetadata } from '@/components/ServicePage';
import { bikeTransportation } from '@/content/services/bike-transportation';

export const metadata = serviceMetadata(bikeTransportation);

export default function BikeTransportationPage() {
  return <ServicePage content={bikeTransportation} />;
}
