import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { View, ViewProps } from "react-native";

export function ThemedView(props: ViewProps) {
  const scheme = useColorScheme();

  return (
    <View
      {...props}
      style={[
        { backgroundColor: Colors[scheme ?? "light"].background },
        props.style,
      ]}
    />
  );
}
