import { DashboardLogo } from "@/components/dashboard-logo";
import { DashboardToggleMenu } from "@/features/dashboard/components/dashboard-toggle-menu";
import { DashboardSidebarMenu } from "@/features/dashboard/components/dashboard-sidebar-menu";
import DashboardHeaderActions from "@/features/dashboard/components/dashboard-header-actions";
import { Toast } from "@heroui/react";

type DashboardLayoutProps = {
  children: React.ReactNode;
};

export default function DashboardLayout({
    children,
  }: DashboardLayoutProps) {
  return (
    <div className="min-h-[100vh] flex flex-col bg-linear-to-br from-black to-gray-500">
      <header className="flex flex-row py-2 px-4 pb-2">
        <div className="flex-1">
            <DashboardToggleMenu />
        </div>
        <DashboardLogo size="xsmall"/>
        <div className="flex-1 flex flex-row-reverse">
          <DashboardHeaderActions />
        </div>
      </header>
      <div className="h-full flex flex-auto flex-col sm:flex-row">
        <aside className="flex flex-col">
            <DashboardSidebarMenu />
        </aside>
        <main className="flex flex-1 flex-col bg-white pt-6 px-4 max-sm:mt-2 sm:mb-2 sm:m-2 rounded-t-3xl sm:rounded-3xl">
            {children}
        </main>
      </div>
      <Toast.Provider />
    </div>
  );
}