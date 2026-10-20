import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { pinjore } from '@/content/locations/pinjore';

export const metadata = locationMetadata(pinjore);

export default function PinjorePage() {
  return <LocationPage content={pinjore} />;
}
