"use client"

import { Button } from "@heroui/react";
import { useDashboardStore } from "../dashboard-store";
import { Bars, Xmark } from "@gravity-ui/icons";
import clsx from "clsx";

export function DashboardToggleMenu() {
    const isMenuOpen = useDashboardStore(
        (state) => state.isMenuOpen
      );
    const toggleIsMenuOpen = useDashboardStore(
        (state) => state.toggleIsMenuOpen
    );
    const Icon = isMenuOpen ? Xmark : Bars;
    const buttonVariant = isMenuOpen
        ? "secondary"
        : "ghost";

    return (
        <Button 
            variant={buttonVariant}
            className={clsx('hover:text-black', {
                "text-black": isMenuOpen,
                "text-white": !isMenuOpen,
            })}
            onClick={toggleIsMenuOpen}
            isIconOnly>
            <Icon className="text-current" />
        </Button>
    )
}