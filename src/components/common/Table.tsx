import {
  ArrowUpDown,
  Calendar,
  Filter,
  Loader2,
  SearchIcon,
} from "lucide-react";
import React from "react";
import IconButton from "../ui/IconButton";
import { TableHeader, TableProps } from "@/types/dashboard";
import { TableIconButton } from "./table/TableIconButton";
import { ClipboardIcon } from "./table/ClipboardIcon";
import { TableLayout } from "./table/TableLayout";
import { SortIcon } from "@/icons";

export const Table = <T extends Record<string, unknown>>({
  headers,
  data = [] as T[],
  customRenderers,
  isLoading = false,
  isError = false,
}: TableProps<T>) => {
  return (
    <div className='w-full overflow-x-auto'>
      <table className='w-full mt-6 min-w-max'>
        <thead>
          <tr className='bg-background-light'>
            {headers.map((header, index) => (
              <th
                key={header.key}
                className={`text-sm text-soft400 font-normal py-3 ${
                  index === 0 ? "rounded-l-lg pl-4" : ""
                } ${index === headers.length - 1 ? "rounded-r-lg pr-4" : ""}`}
              >
                <div className='flex items-center gap-1 justify-between'>
                  <span>{header.label}</span>
                  {header.key !== "actions" && header.key !== "Check" && (
                    // <ArrowUpDown className='w-3 h-3 cursor-pointer text-soft400' />
                    <SortIcon size={10} className='mr-4' />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={headers.length} className='px-6 py-8'>
                <div className='flex items-center justify-center'>
                  <Loader2 className='w-6 h-6 text-text-primary animate-spin' />
                </div>
              </td>
            </tr>
          ) : isError ? (
            <tr>
              <td
                colSpan={headers.length}
                className='px-6 py-8 text-center text-text-error'
              >
                Error loading data
              </td>
            </tr>
          ) : !data?.length ? (
            <tr>
              <td
                colSpan={headers.length}
                className='px-6 py-8 text-center text-soft400'
              >
                No data found
              </td>
            </tr>
          ) : (
            data?.map((item, index) => (
              <tr key={index} className='border-b border-border-table-row'>
                {headers.map((header, cellIndex) => {
                  const value = item[header.key as keyof T];
                  return (
                    <td
                      key={`${item.id}-${header.key}`}
                      className={`py-4 max-lg:px-4 text-wrap whitespace-nowrap text-left text-sm ${
                        cellIndex === 0 ? "pl-4" : ""
                      } ${cellIndex === headers.length - 1 ? "pr-4" : ""}`}
                    >
                      {customRenderers && header.key in customRenderers
                        ? customRenderers[header.key as keyof T]?.(value, item)
                        : (value as React.ReactNode)}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
export default Table;
