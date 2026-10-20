import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { panchkula } from '@/content/locations/panchkula';

export const metadata = locationMetadata(panchkula);

export default function PanchkulaPage() {
  return <LocationPage content={panchkula} />;
}
