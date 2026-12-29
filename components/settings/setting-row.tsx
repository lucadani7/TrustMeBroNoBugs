"use client";

import { useId } from "react";
import { Switch } from "@/components/ui/switch";

interface SettingRowProps {
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function SettingRow({ title, description, checked, onChange }: SettingRowProps) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-6 py-5">
      <div>
        <p id={`${id}-title`} className="font-medium">
          {title}
        </p>
        <p id={`${id}-description`} className="mt-0.5 text-sm text-muted">
          {description}
        </p>
      </div>
      <Switch
        checked={checked}
        onChange={onChange}
        labelledBy={`${id}-title`}
        describedBy={`${id}-description`}
      />
    </div>
  );
}
