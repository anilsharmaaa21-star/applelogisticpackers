import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { jalandhar } from '@/content/locations/ramgarh-jalandhar';

export const metadata = locationMetadata(jalandhar);

export default function JalandharPage() {
  return <LocationPage content={jalandhar} />;
}
