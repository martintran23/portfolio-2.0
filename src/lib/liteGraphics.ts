type NavigatorHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

export function liteGraphics() {
  if (typeof window === "undefined") return false;
  const hints = navigator as NavigatorHints;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  if (hints.connection?.saveData) return true;
  if (
    typeof hints.deviceMemory === "number" &&
    hints.deviceMemory > 0 &&
    hints.deviceMemory <= 4
  ) {
    return true;
  }
  const cores = navigator.hardwareConcurrency;
  return cores > 0 && cores <= 4;
}

// Keep this in step with liteGraphics. It runs before paint so a slow device never blurs the rooms.
export const liteGraphicsScript =
  '(function(){try{var n=navigator,c=n.connection,m=n.deviceMemory,h=n.hardwareConcurrency,lite=matchMedia("(prefers-reduced-motion: reduce)").matches||!!(c&&c.saveData)||(typeof m==="number"&&m>0&&m<=4)||(typeof h==="number"&&h>0&&h<=4);document.documentElement.dataset.graphics=lite?"lite":"full";}catch(e){}})();';
