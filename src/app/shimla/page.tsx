import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { shimla } from '@/content/locations/shimla';

export const metadata = locationMetadata(shimla);

export default function ShimlaPage() {
  return <LocationPage content={shimla} />;
}
