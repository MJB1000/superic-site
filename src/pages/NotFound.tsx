import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { WrongTurn } from "@/design-system";
import SEOHead from "@/components/SEOHead";

export default function NotFound() {
  const { pathname } = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", pathname);
  }, [pathname]);

  return (
    <>
      <SEOHead title="Wrong turn" description="This road doesn't go anywhere yet." />
      <WrongTurn />
    </>
  );
}
