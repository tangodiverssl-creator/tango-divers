export const backgroundMotionEvent = "tango:background-motion";
export type BackgroundMotionDetail = { enabled: boolean };
let sessionMotionOverride: boolean | null = null;
export function getSessionMotionOverride() { return sessionMotionOverride; }
export function setSessionMotionOverride(enabled: boolean | null) { sessionMotionOverride = enabled; }
