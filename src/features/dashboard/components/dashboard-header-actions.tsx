"use client"

import { useRouter } from "next/navigation";
import { ArrowRightFromSquare, Bell, Gear, Person } from "@gravity-ui/icons";
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownPopover, Label, Separator, toast } from "@heroui/react";

import { signOutAction } from "@/features/auth/actions";

export default function HeaderActions() {
    const router = useRouter();
  
    const handleSignOut = async () => {
      try {
        await signOutAction();
  
        router.push("/login");
      } catch (error) {
        toast.danger("Erro ao sair da conta");
      }
    };

    const handleInDevelopment = () => {
      toast.warning("Esta funcionalidade ainda não está disponível");
    };
  
    return (
      <div className="flex gap-2">
        <Button
          aria-label="Notificações"
          variant="ghost"
          isIconOnly
          className="text-gray-300 hover:text-black"
          onPress={handleInDevelopment}
        >
          <Bell className="text-current" />
        </Button>
  
        <Dropdown>
          <Button
            aria-label="Menu do usuário"
            variant="outline"
            isIconOnly
            className="text-gray-300 hover:bg-white hover:text-black"
          >
            <Person className="text-current" />
          </Button>
  
          <DropdownPopover>
            <DropdownMenu>
              <DropdownItem className="text-black" onAction={handleInDevelopment}>
                <Gear />
                <span>Configurações</span>
              </DropdownItem>
  
              <Separator />
  
              <DropdownItem
                onAction={handleSignOut}
                className="text-danger"
              >
                <ArrowRightFromSquare />
                <span>Sair da conta</span>
              </DropdownItem>
            </DropdownMenu>
          </DropdownPopover>
        </Dropdown>
      </div>
    );
  }