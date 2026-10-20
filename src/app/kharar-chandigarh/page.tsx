import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { kharar } from '@/content/locations/kharar-chandigarh';

export const metadata = locationMetadata(kharar);

export default function KhararPage() {
  return <LocationPage content={kharar} />;
}
