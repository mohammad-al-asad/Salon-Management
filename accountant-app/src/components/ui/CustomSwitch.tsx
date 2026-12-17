import React from "react";
import { Host, Switch as ExpoSwitch } from "@expo/ui";

interface CustomSwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  activeColor?: string;
  inactiveColor?: string;
}

export default function CustomSwitch({
  value,
  onValueChange,
}: CustomSwitchProps) {
  return (
    <Host matchContents>
      <ExpoSwitch
        value={value}
        onValueChange={onValueChange}
      />
    </Host>
  );
}
