import { officeHours } from '../../data/content';

export default function OfficeHours() {
  return <div className="office-hours">
    <h3>Office hours</h3>
    <dl>{officeHours.map(([day, hours]) => <div key={day}><dt>{day}</dt><dd>{hours}</dd></div>)}</dl>
  </div>;
}
