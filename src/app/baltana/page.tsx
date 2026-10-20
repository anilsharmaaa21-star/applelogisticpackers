import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { baltana } from '@/content/locations/baltana';

export const metadata = locationMetadata(baltana);

export default function BaltanaPage() {
  return <LocationPage content={baltana} />;
}
