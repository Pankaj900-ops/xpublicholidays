import { ReactElement } from "react";
import { Holiday } from "../types/Holiday";

interface HolidayListProps {
  holidays: Holiday[];
}

function HolidayList({ holidays }: HolidayListProps): ReactElement {
  return (
    <section id="holiday-list" className="holiday-list">
      {holidays.map((holiday) => (
        <article
          key={`${holiday.Date}-${holiday["Holiday Name"]}`}
          className="holiday-card"
        >
          <h2>{holiday["Holiday Name"]}</h2>
          <p>{holiday.Date}</p>
          <p>{holiday.Type}</p>
        </article>
      ))}
    </section>
  );
}

export default HolidayList;
