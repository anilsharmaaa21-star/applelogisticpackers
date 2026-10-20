import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { baddi } from '@/content/locations/baddi';

export const metadata = locationMetadata(baddi);

export default function BaddiPage() {
  return <LocationPage content={baddi} />;
}
