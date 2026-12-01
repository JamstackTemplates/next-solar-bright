import { business } from '../content/business';
import { summariseHours } from '../lib/hours';

export const baseAddressLines = (
  <>
    <span className="block">Adelaide SA 5000</span>
  </>
);

function HoursRows() {
  return summariseHours(business.hours).map(({ days, window }) => (
    <div key={days} className="flex justify-between gap-4">
      <dt>{days}</dt>
      <dd className="text-right font-semibold tabular-nums">{window}</dd>
    </div>
  ));
}

const officeHoursRows = (
  <HoursRows />
);

export function OfficeHours({ className }: { className?: string }) {
  if (!business.hours.length) return null;
  return <dl className={className}>{officeHoursRows ?? <HoursRows />}</dl>;
}
