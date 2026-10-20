import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { dhakoli } from '@/content/locations/dhakoli-zirakpur';

export const metadata = locationMetadata(dhakoli);

export default function DhakoliPage() {
  return <LocationPage content={dhakoli} />;
}
