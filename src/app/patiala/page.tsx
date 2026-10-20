import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { patiala } from '@/content/locations/patiala';

export const metadata = locationMetadata(patiala);

export default function PatialaPage() {
  return <LocationPage content={patiala} />;
}
