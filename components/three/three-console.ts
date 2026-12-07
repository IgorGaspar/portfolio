import { setConsoleFunction } from "three";

// @react-three/fiber 9.x still builds its frame clock with `new THREE.Clock()`, which three r183+
// flags as deprecated. Our scene never reads that clock, and no released R3F version uses
// THREE.Timer yet (only the v10 pre-releases), so this one warning is dropped and every other
// three.js message still reaches the console. Remove this file once R3F ships the switch.
const CLOCK_DEPRECATION = "THREE.Clock: This module has been deprecated";

type Level = "log" | "warn" | "error";

export function forwardThreeMessage(level: Level, message: string, ...params: unknown[]) {
  if (level === "warn" && message.startsWith(CLOCK_DEPRECATION)) return;
  console[level](message, ...params);
}

setConsoleFunction(forwardThreeMessage);
