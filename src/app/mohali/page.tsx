import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { mohali } from '@/content/locations/mohali';

export const metadata = locationMetadata(mohali);

export default function MohaliPage() {
  return <LocationPage content={mohali} />;
}
