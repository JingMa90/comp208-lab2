import React, { useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import { common } from "../styles/common";

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const [isPurple, setIsPurple] = useState(false);

  return (
    <View
     style={[
      common.screen,
      isPurple ? common.bgPurple : common.bgWhite,
     ]}
    >
    <View style={common.centerContent}>
      {/* text */}
      <Text style={common.title}>Jing’s Lab 2</Text>
      <Text style={common.subtitle}>
        Background is currently: {isPurple ? "Purple" : "White"}
      </Text>

      {/* image */}
      <Image
        source={require("@/assets/images/eevee.png")}
        style={styles.image}
        resizeMode="contain"
      />

      {/* interactive buttons */}
      <PrimaryButton
        title={`Tap Count: ${count}`}
        onPress={() => setCount(count + 1)}
      />
      <PrimaryButton
        title="Toggle Background Color"
        onPress={() => setIsPurple((p) => !p)}
      />
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: 160,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: "#222",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
