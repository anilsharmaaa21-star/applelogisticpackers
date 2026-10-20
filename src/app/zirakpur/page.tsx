import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { zirakpur } from '@/content/locations/zirakpur';

export const metadata = locationMetadata(zirakpur);

export default function ZirakpurPage() {
  return <LocationPage content={zirakpur} />;
}
