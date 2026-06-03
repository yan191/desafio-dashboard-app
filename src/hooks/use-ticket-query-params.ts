import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useTicketQueryParams() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
  
    const updateParam = useCallback(
        (
          key: string,
          value: string | null,
          options?: { resetPage?: boolean },
        ) => {
          const params = new URLSearchParams(
            searchParams.toString(),
          );
      
          if (value) {
            params.set(key, value);
          } else {
            params.delete(key);
          }
      
          if (options?.resetPage ?? true) {
            params.set('page', '1');
          }
      
          router.push(`${pathname}?${params.toString()}`);
        },
        [pathname, router, searchParams],
      );
  
    return {
      searchParams,
      updateParam,
    };
  }