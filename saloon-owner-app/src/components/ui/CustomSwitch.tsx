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
  activeColor = "#635BFF",
}: CustomSwitchProps) {
  return (
    <Host matchContents colorScheme="light" seedColor={activeColor}>
      <ExpoSwitch
        value={value}
        onValueChange={onValueChange}
      />
    </Host>
  );
}
