import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { common } from "../styles/common";

export default function DetailScreen() {
  return (
  <View style={[common.screen, common.bgWhite]}>
  <View style={common.centerContent}>
    {/* header */}
    <View style={styles.header}>
      <Text style={common.title}>Detail</Text>
      <Text style={common.subtitle}>
        A fun Pokémon fact section (placeholder).
      </Text>
    </View>

    {/* detail */}
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Did you know?</Text>
      <Text style={styles.body}>
        Eevee is one of the most unique Pokémon because it can evolve into
        multiple different forms depending on special conditions. This makes
        Eevee a symbol of adaptability and choice in the Pokémon world.
      </Text>
      <Text style={styles.body}>
        As of today, Eevee has eight known evolutions, often called
        “Eeveelutions,” each representing a different elemental type.
      </Text>
    </View>

    {/* image */}
    <View style={styles.imageContainer}>
      <Image
        source={require("../../assets/images/eeveelutions.png")}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  

  {/* footer */}
  <View style={styles.footer}>
    <Text style={styles.footerText}>COMP 208 • Lab 2</Text>
    <Text style={styles.footerText}>Student: Jing Ma</Text>
  </View>
</View>
</View>
  );
}

const styles = StyleSheet.create({
  /* header */
  header: {
    padding: 16,
    backgroundColor: "#FFCC80",
  },
  /* detail */
  card: {
    margin: 16,
    padding: 16,
    borderRadius: 14,
    backgroundColor: "#FFF3E0",
    gap: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
  },
  /* image */
  imageContainer: {
    alignItems: "center",
    marginTop: 8,
  },
  image: {
    width: 400,
    height: 400,
  },
  /* footer */
  footer: {
    marginTop: "auto",
    padding: 12,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
    backgroundColor: "#FFFFFF",
  },
  footerText: {
    fontSize: 13,
    opacity: 0.7,
  },
});
