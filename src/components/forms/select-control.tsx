"use client";

import type { Ref } from "react";
import { cn } from "cn";

import { controlClass } from "@/components/forms/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface SelectControlProps {
  id: string;
  name: string;
  /** An empty string means nothing is chosen, matching the form defaults. */
  value: string;
  onValueChange: (value: string) => void;
  onBlur: () => void;
  options: { value: string; label: string }[];
  placeholder: string;
  triggerRef?: Ref<HTMLButtonElement>;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}

/** The shadcn Select, sized and styled like the other form controls. */
export function SelectControl({ id, name, value, onValueChange, onBlur, options, placeholder, triggerRef, ...aria }: SelectControlProps) {
  return (
    <Select
      id={id}
      name={name}
      items={options}
      value={value === "" ? null : value}
      onValueChange={(next) => onValueChange((next as string | null) ?? "")}
      onOpenChange={(open) => !open && onBlur()}
    >
      <SelectTrigger ref={triggerRef} className={cn(controlClass, "justify-between data-[size=default]:h-12")} {...aria}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} className="p-1">
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            className="min-h-10 py-2 pl-2.5 text-[0.9375rem] focus:bg-sage-soft focus:text-forest-deep not-data-[variant=destructive]:focus:**:text-forest-deep"
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
