import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { rajpura } from '@/content/locations/rajpura-panjab';

export const metadata = locationMetadata(rajpura);

export default function RajpuraPage() {
  return <LocationPage content={rajpura} />;
}
