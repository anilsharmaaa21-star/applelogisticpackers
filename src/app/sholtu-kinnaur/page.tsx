import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { sholtu } from '@/content/locations/sholtu-kinnaur';

export const metadata = locationMetadata(sholtu);

export default function SholtuPage() {
  return <LocationPage content={sholtu} />;
}
