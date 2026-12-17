/* Lets a page say "I already end on the dark plate", so the footer skips its
 * light-to-dark horizon and the two run together with no white band.
 * Used by pages that can live at any URL (the 404); fixed pages are listed in Footer. */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const FooterToneContext = createContext<{ endsDark: boolean; setEndsDark: (v: boolean) => void }>({
  endsDark: false,
  setEndsDark: () => {},
});

export function FooterToneProvider({ children }: { children: ReactNode }) {
  const [endsDark, setEndsDark] = useState(false);
  const value = useMemo(() => ({ endsDark, setEndsDark }), [endsDark]);
  return <FooterToneContext.Provider value={value}>{children}</FooterToneContext.Provider>;
}

/** Read by the footer. */
// eslint-disable-next-line react-refresh/only-export-components
export function useFooterTone() {
  return useContext(FooterToneContext).endsDark;
}

/** Call from a page whose last section is dark. */
// eslint-disable-next-line react-refresh/only-export-components
export function usePageEndsDark() {
  const { setEndsDark } = useContext(FooterToneContext);
  useEffect(() => {
    setEndsDark(true);
    return () => setEndsDark(false);
  }, [setEndsDark]);
}
