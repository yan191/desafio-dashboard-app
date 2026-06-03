'use client';

import {
  Label,
  ListBox,
  Select,
} from '@heroui/react';

import {
  TICKET_CATEGORY_OPTIONS,
  TICKET_STATUS_OPTIONS,
} from '@/features/ticket/constants/ticket-filter-options';
import { useTicketQueryParams } from '@/hooks/use-ticket-query-params';

const TICKET_FILTERS = [
  {
    key: 'status',
    label: 'Status',
    placeholder: 'Todos',
    options: TICKET_STATUS_OPTIONS,
  },
  {
    key: 'category',
    label: 'Categoria',
    placeholder: 'Todas',
    options: TICKET_CATEGORY_OPTIONS,
  },
] as const;

export function TicketFilters() {
  const {
    searchParams,
    updateParam,
  } = useTicketQueryParams();

  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      {TICKET_FILTERS.map((filter) => {
        const selectedValue =
          searchParams.get(filter.key) ?? null;

        return (
          <Select
            key={filter.key}
            value={selectedValue}
            onChange={(value) =>
              updateParam(
                filter.key,
                value?.toString() || null,
              )
            }
            placeholder={filter.placeholder}
            className="w-full sm:max-w-xs"
          >
            <Label>{filter.label}</Label>

            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>

            <Select.Popover>
              <ListBox>
                {filter.options.map((option) => (
                  <ListBox.Item
                    key={`${filter.key}-${option.id}`}
                    id={option.id}
                    textValue={option.label}
                  >
                    {option.label}
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                ))}
              </ListBox>
            </Select.Popover>
          </Select>
        );
      })}
    </div>
  );
}