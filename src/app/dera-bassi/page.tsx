import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { deraBassi } from '@/content/locations/dera-bassi';

export const metadata = locationMetadata(deraBassi);

export default function DeraBassiPage() {
  return <LocationPage content={deraBassi} />;
}
