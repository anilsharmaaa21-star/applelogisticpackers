import { ludhiana } from './ludhiana';
import { mohali } from './mohali';
import { panchkula } from './panchkula';
import { zirakpur } from './zirakpur';
import { kharar } from './kharar-chandigarh';
import { dhakoli } from './dhakoli-zirakpur';
import { baltana } from './baltana';
import { deraBassi } from './dera-bassi';
import { pinjore } from './pinjore';
import { baddi } from './baddi';
import { ambala } from './ambala';
import { patiala } from './patiala';
import { rajpura } from './rajpura-panjab';
import { banur } from './banur-panjab';
import { jalandhar } from './ramgarh-jalandhar';
import { shimla } from './shimla';
import { dharamshala } from './dharmshala';
import { palampur } from './palampur';
import { kinnaur } from './kinnaur';
import { sholtu } from './sholtu-kinnaur';
import { rampurBushahr } from './rampur-bushahr-himachal';
import type { LocationContent } from './types';

/** Content for every rebuilt location page, in LOCATIONS order. Each has a route at src/app/<slug>/page.tsx. */
export const LOCATION_PAGES: LocationContent[] = [ludhiana, mohali, panchkula, zirakpur, kharar, dhakoli, baltana, deraBassi, pinjore, baddi, ambala, patiala, rajpura, banur, jalandhar, shimla, dharamshala, palampur, kinnaur, sholtu, rampurBushahr];

export type { LocationContent } from './types';
