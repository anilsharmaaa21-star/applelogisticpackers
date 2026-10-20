import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { palampur } from '@/content/locations/palampur';

export const metadata = locationMetadata(palampur);

export default function PalampurPage() {
  return <LocationPage content={palampur} />;
}
