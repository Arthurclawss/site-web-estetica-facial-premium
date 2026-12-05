const procedurePaths: Record<string, string> = {
  botox: "M5 19Q17 9 34 18 M8 25Q20 36 34 24 M12 28l-3 4 M17 30l-1 4 M36 21l6-3 M37 25l6 1 M36 29l5 4",
  bioestimuladores: "M8 37C8 16 40 32 40 11 M8 11C8 32 40 16 40 37 M14 8C14 23 34 25 34 40 M14 40C14 25 34 23 34 8 M17 12h14 M19 16h10 M19 32h10 M17 36h14",
  preenchimento: "M4 24C12 21 15 13 21 17L24 19L27 17C33 13 36 21 44 24C32 39 16 39 4 24Z M4 24Q14 26 20 23Q24 22 28 23Q34 26 44 24 M18 30Q24 32 30 30",
  lipoenzimatica: "M14 5C22 20 5 26 10 43 M34 5C26 20 43 26 38 43 M12 27Q24 36 36 27 M24 22v2 M6 15h7l-3-3 M13 15l-3 3 M42 15h-7l3-3 M35 15l3 3",
  pele: "M24 4C21 10 16 14 16 18a8 8 0 0 0 16 0C32 14 27 10 24 4Z M20 18q0 4 4 4 M5 32Q10 28 17 32T30 32T43 32 M5 39Q10 35 17 39T30 39T43 39",
};

export function ProcedureIcon({ id }: { id: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-11 w-11 text-gold-dark transition-colors duration-300 group-hover:text-espresso"
    >
      <path d={procedurePaths[id]} />
    </svg>
  );
}
