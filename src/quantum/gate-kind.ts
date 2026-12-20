/** The single-qubit gates, each defined by a 2×2 matrix. */
export type UnitaryKind = "H" | "X" | "Y" | "Z" | "S" | "T";

/** Every gate a player can place: the single-qubit gates, a control dot (C) and a measurement (M). */
export type GateKind = UnitaryKind | "C" | "M";
