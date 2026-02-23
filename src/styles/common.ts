import { StyleSheet } from "react-native";

export const common = StyleSheet.create({
  screen: {
    flex: 1,
  },

  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  
  title: {
    fontSize: 28,
    fontWeight: "700",
  },

  subtitle: {
    fontSize: 16,
    opacity: 0.8,
  },

  bgWhite: {
    backgroundColor: "#FFFFFF",
  },

  bgPurple: {
    backgroundColor: "#7B1FA2",
  },
});
