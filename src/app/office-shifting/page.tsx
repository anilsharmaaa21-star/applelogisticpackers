import { ServicePage, serviceMetadata } from '@/components/ServicePage';
import { officeShifting } from '@/content/services/office-shifting';

export const metadata = serviceMetadata(officeShifting);

export default function OfficeShiftingPage() {
  return <ServicePage content={officeShifting} />;
}
