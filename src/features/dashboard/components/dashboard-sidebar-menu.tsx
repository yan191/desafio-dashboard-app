"use client"

import { ListBox, ListBoxItem, ListBoxSection } from "@heroui/react";
import { useDashboardStore } from "../dashboard-store";
import { siteConfig } from "@/config/site";
import { useViewport } from "@/hooks/use-viewport";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";

const ICON_SIZE = 28;

const MENU_ITEM_CLASS =
  'flex flex-row mb-2 cursor-pointer border-2';

export function DashboardSidebarMenu() {
  const isMenuOpen = useDashboardStore((state) => state.isMenuOpen);
  const { isMobile } = useViewport();
  const pathname = usePathname();
  const router = useRouter();

  const currentRoute = pathname.replace(/^\/dashboard/, '');
  const isActiveRoute = (route: string) =>
    currentRoute === route;

  const getItemClassName = (route: string) =>
    clsx(MENU_ITEM_CLASS, {
      "text-white border-current hover:text-black":
        isActiveRoute(route),
      "text-gray-500 border-transparent":
        !isActiveRoute(route),
    });

  const handleOptionClick = (route: string) => {
    if (isActiveRoute(route)) return;

    router.push(`/dashboard${route}`);
  };

  if (isMobile && !isMenuOpen) {
    return null;
  }

  return (
    <ListBox
      className="mt-8 flex flex-col max-sm:items-center"
      onAction={(key) => handleOptionClick(String(key))}
    >
      <ListBoxSection className="transition duration-300 ease-in-out">
        {siteConfig.navItems.map((navItem) => (
          <ListBoxItem
            key={navItem.link}
            id={navItem.link}
            className={getItemClassName(navItem.link)}
          >
            {navItem.icon({
              width: ICON_SIZE,
              height: ICON_SIZE,
            })}

            {isMenuOpen && (
              <span className="max-w-[150px] pl-2 text-lg text-inherit">
                {navItem.name}
              </span>
            )}
          </ListBoxItem>
        ))}
      </ListBoxSection>
    </ListBox>
  );
}