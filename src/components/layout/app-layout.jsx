import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "@/components/layout/footer";
import { Sidebar } from "@/components/layout/sidebar";
import LoadingComponent from "@/components/LoadingComponent";
import { useSidebar } from "@/hooks/use-sidebar";
import { cn } from "@/lib/utils";

export default function AppLayout() {
  const { getOpenState, settings } = useSidebar();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (<>
    <Sidebar />
    <main
      className={cn(
        "min-h-[calc(100vh_-_56px)] bg-zinc-50 dark:bg-zinc-900 transition-[margin-left] ease-in-out duration-300",
        !settings.disabled && (!getOpenState() ? "lg:ml-[90px]" : "lg:ml-72")
      )}>
      <Suspense fallback={<LoadingComponent />}>
        <Outlet />
      </Suspense>
    </main>
    <footer
      className={cn(
        "transition-[margin-left] ease-in-out duration-300",
        !settings.disabled && (!getOpenState() ? "lg:ml-[90px]" : "lg:ml-72")
      )}>
      <Footer />
    </footer>
  </>);
}
