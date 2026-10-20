import { ServicePage, serviceMetadata } from '@/components/ServicePage';
import { houseShifting } from '@/content/services/house-shifting';

export const metadata = serviceMetadata(houseShifting);

export default function HouseShiftingPage() {
  return <ServicePage content={houseShifting} />;
}
