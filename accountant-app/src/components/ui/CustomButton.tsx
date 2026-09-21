import React from "react";
import {
  StyleSheet,
  ViewStyle,
  TextStyle,
  StyleProp,
  View,
} from "react-native";
import { Button as ExpoButton, ButtonVariant } from "@expo/ui";

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost" | "filled" | "outlined" | "text";
  size?: "small" | "medium" | "large";
  isLoading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  buttonStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export default function CustomButton({
  title,
  onPress,
  variant = "primary",
  size = "medium",
  disabled = false,
  style,
  buttonStyle,
}: CustomButtonProps) {
  const getExpoVariant = (): ButtonVariant => {
    switch (variant) {
      case "outline":
      case "outlined":
      case "ghost":
        return "outlined";
      case "text":
        return "text";
      case "primary":
      case "secondary":
      case "danger":
      case "filled":
      default:
        return "filled";
    }
  };

  const getSizeStyle = (): ViewStyle => {
    switch (size) {
      case "small":
        return styles.smallContainer;
      case "large":
        return styles.largeContainer;
      case "medium":
      default:
        return styles.mediumContainer;
    }
  };

  return (
    <View style={[styles.wrapper, getSizeStyle(), style, buttonStyle]}>
      <ExpoButton
        label={title}
        onPress={onPress}
        disabled={disabled}
        variant={getExpoVariant()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: "stretch",
  },
  smallContainer: {
    minHeight: 34,
  },
  mediumContainer: {
    minHeight: 44,
  },
  largeContainer: {
    minHeight: 52,
  },
});
