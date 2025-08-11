import { useState } from "react";

export function useMoonPhase(initialDate) {
  const [date, setDate] = useState(initialDate);
  const [phases, setPhases] = useState([]);

  // TODO: Fetch phases when date changes

  return { date, setDate, phases, setPhases };
}
