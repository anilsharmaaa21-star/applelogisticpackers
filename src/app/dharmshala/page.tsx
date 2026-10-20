import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { dharamshala } from '@/content/locations/dharmshala';

export const metadata = locationMetadata(dharamshala);

export default function DharamshalaPage() {
  return <LocationPage content={dharamshala} />;
}
