import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { banur } from '@/content/locations/banur-panjab';

export const metadata = locationMetadata(banur);

export default function BanurPage() {
  return <LocationPage content={banur} />;
}
