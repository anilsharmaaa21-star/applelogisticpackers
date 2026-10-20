import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { ambala } from '@/content/locations/ambala';

export const metadata = locationMetadata(ambala);

export default function AmbalaPage() {
  return <LocationPage content={ambala} />;
}
