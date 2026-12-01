import { parseOpeningHours } from '../lib/hours.ts';
import { site } from '../lib/site.ts';

export const headline: string = "Let the sun pay the power bill.";
export const introduction: string = "Fixed-price solar and home batteries for Adelaide homes, installed by our own crew in a day or two.";
export const publicEmail: string = "hello@sunwardsolar.example";
export const publicPhone: string = "(08) 5550 2146";
export const baseAddress: string = "\nAdelaide\nSA\n5000\nAU";
export const serviceAreaText: string = "Adelaide Metro | North to Gawler, south to Sellicks Beach\nAdelaide Hills | Stirling, Hahndorf, Mount Barker\nFleurieu Peninsula | McLaren Vale, Victor Harbor, Goolwa";
export const officeHours: string = "Mo-Fr 08:00–17:30; Sa 09:00–12:00";

export const showAdelaideExample = true;
const landmark = "Victoria Square / Tarntanyangga";
const appointmentNote = "By appointment only — no walk-in showroom.";
const sampleNotice = "Sample business for the Jamstacks gallery — all names, prices, accreditation claims and contact details are fictitious.";

function parseBaseAddress(value: string) {
  if (!value.trim()) return null;
  const [street, locality, region, postalCode, country] = value.split('\n');
  return { street, locality, region, postalCode, country };
}

function parseServiceArea(value: string) {
  const rows = new Set(value.split(/\r?\n/).map(line => line.trim()).filter(Boolean));
  return [...rows].map(line => {
    const [name, ...notes] = line.split('|');
    return { id: line, region: name.trim(), places: notes.join('|').trim() };
  }).filter(area => area.region);
}

export const phoneHref = publicPhone ? 'tel:' + publicPhone.replace(/[^\d+]/g, '') : '';

export const business = {
  name: site.name,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  location: parseBaseAddress(baseAddress),
  landmark,
  appointmentNote,
  serviceArea: parseServiceArea(serviceAreaText),
  hours: parseOpeningHours(officeHours),
  enquiries: {
    title: 'Ask for a free quote',
    introduction:
      'Send through a few details about your roof and bills. We reply within one business day, and every price, rebate figure and install date is confirmed in writing after a roof check.',
    usefulToInclude: [
      'Your suburb',
      'Roof type (tile or tin) and number of storeys',
      'A recent quarterly electricity bill amount',
      'Whether you already have solar panels',
      'The package you are interested in',
      'Any EV charger, pool pump or blackout backup needs',
    ],
  },
  sampleNotice,
};
