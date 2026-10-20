import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { kinnaur } from '@/content/locations/kinnaur';

export const metadata = locationMetadata(kinnaur);

export default function KinnaurPage() {
  return <LocationPage content={kinnaur} />;
}
