import { bikeTransportation } from './bike-transportation';
import { carTransportation } from './car-transportation';
import { houseShifting } from './house-shifting';
import { officeShifting } from './office-shifting';
import { warehouseStorage } from './warehouse-storage';

/** Page content for every service, in the same order as SERVICES. */
export const SERVICE_PAGES = [houseShifting, officeShifting, warehouseStorage, carTransportation, bikeTransportation];

export type { ServiceContent } from './types';
