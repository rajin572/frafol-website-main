"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { cn } from "@/lib/utils";
import { searchTowns } from "@/services/TownService/TownApi";
import { ALL_TOWNS, ALL_TOWNS_LABEL } from "@/utils/townList";
import { Form, Select, Typography } from "antd";
import React, { useEffect, useRef, useState } from "react";

type TTownSelectProps = {
  name: string;
  label?: React.ReactNode;
  placeholder?: string;
  rules?: Array<Record<string, any>>;
  mode?: "multiple";
  // Adds "Všetky mestá". While it is selected no other town can be picked.
  allowAll?: boolean;
  allowClear?: boolean;
  labelClassName?: string;
  selectClassName?: string;
};

type TControlProps = Pick<TTownSelectProps, "placeholder" | "mode" | "allowAll" | "allowClear" | "selectClassName"> & {
  value?: any;
  onChange?: (value: any) => void;
};

// The Form.Item hands `value` / `onChange` to this control.
const TownControl = ({ value, onChange, placeholder, mode, allowAll, allowClear, selectClassName }: TControlProps) => {
  const [towns, setTowns] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // Only the newest answer is shown when the user keeps typing.
  const latest = useRef(0);

  const load = (term: string) => {
    const id = ++latest.current;
    setLoading(true);
    searchTowns(term)
      .then((list) => {
        if (id === latest.current) setTowns(list);
      })
      .finally(() => {
        if (id === latest.current) setLoading(false);
      });
  };

  useEffect(() => {
    load("");
    return () => clearTimeout(timer.current);
  }, []);

  const handleSearch = (term: string) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => load(term.trim()), 300);
  };

  const selected: string[] = Array.isArray(value) ? value : [];
  const allSelected = mode === "multiple" && selected.includes(ALL_TOWNS);

  const handleChange = (next: any) => {
    if (mode === "multiple" && Array.isArray(next) && next.includes(ALL_TOWNS)) {
      // "All" replaces everything else.
      onChange?.([ALL_TOWNS]);
      return;
    }
    onChange?.(next);
  };

  const options = [
    ...(allowAll ? [{ value: ALL_TOWNS, label: ALL_TOWNS_LABEL }] : []),
    ...towns.map((name) => ({ value: name, label: name, disabled: allSelected })),
  ];

  return (
    <Select
      showSearch
      filterOption={false}
      onSearch={handleSearch}
      loading={loading}
      mode={mode}
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      allowClear={allowClear}
      options={options}
      className={cn(
        "!h-10 !text-base-color border !border-primary-color !ring-0 rounded-md",
        selectClassName
      )}
    />
  );
};

// Town dropdown that searches the backend while typing (there are thousands of towns).
const TownSelect = ({
  name,
  label,
  placeholder,
  rules = [],
  mode,
  allowAll,
  allowClear,
  labelClassName,
  selectClassName,
}: TTownSelectProps) => (
  <div>
    {label && (
      <Typography.Title level={5} className={cn("!text-base-color !font-normal", labelClassName)}>
        {label}
      </Typography.Title>
    )}
    <Form.Item name={name} rules={rules}>
      <TownControl
        placeholder={placeholder}
        mode={mode}
        allowAll={allowAll}
        allowClear={allowClear}
        selectClassName={selectClassName}
      />
    </Form.Item>
  </div>
);

export default TownSelect;
