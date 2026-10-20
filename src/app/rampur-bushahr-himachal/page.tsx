import { LocationPage, locationMetadata } from '@/components/location/LocationPage';
import { rampurBushahr } from '@/content/locations/rampur-bushahr-himachal';

export const metadata = locationMetadata(rampurBushahr);

export default function RampurBushahrPage() {
  return <LocationPage content={rampurBushahr} />;
}
