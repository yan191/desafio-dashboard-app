'use client';

import {
  useEffect,
  useState,
} from 'react';
import {
  InputGroup,
  TextField,
} from '@heroui/react';
import { Magnifier } from '@gravity-ui/icons';

import { useTicketQueryParams } from '@/hooks/use-ticket-query-params';

const SEARCH_PARAM = 'search';

export function TicketSearch() {
  const { searchParams, updateParam } =
    useTicketQueryParams();

  const urlSearch =
    searchParams.get(SEARCH_PARAM) ?? '';

  const [search, setSearch] =
    useState(urlSearch);

  useEffect(() => {
    setSearch(urlSearch);
  }, [urlSearch]);

  useEffect(() => {
    const normalizedSearch = search.trim();
    const normalizedUrlSearch = urlSearch.trim();
  
    if (normalizedSearch === normalizedUrlSearch) {
      return;
    }
  
    const timeoutId = window.setTimeout(() => {
      updateParam(
        SEARCH_PARAM,
        normalizedSearch || null,
      );
    }, 400);
  
    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [search, urlSearch, updateParam]);

  return (
    <TextField
      aria-label="Buscar chamados"
      className="w-full max-w-md"
      value={search}
      onChange={setSearch}
    >
      <InputGroup fullWidth>
        <InputGroup.Prefix>
          <Magnifier className="size-4 text-muted" />
        </InputGroup.Prefix>

        <InputGroup.Input placeholder="Buscar por número ou título..." />
      </InputGroup>
    </TextField>
  );
}