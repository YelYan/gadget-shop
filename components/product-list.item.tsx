import { Product } from "@/assets/types/product";
import { Link } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

const ProductListItem = ({ product }: { product: Product }) => {
  return (
    <Link asChild href={`/product/${product.slug}`}>
      <Pressable style={styles.item}>
        <View style={styles.itemImageContainer}>
          <Image source={product.heroImage} style={styles.itemImage} />
        </View>
        <View style={styles.itemTextContainer}>
          <Text style={styles.itemTitle}>{product.title}</Text>
          <Text style={styles.itemPrice}>${product.price.toFixed(2)}</Text>
        </View>
      </Pressable>
    </Link>
  );
};

export default ProductListItem;

const styles = StyleSheet.create({
  item: {
    width: "48%",
    backgroundColor: "white",
    borderRadius: 10,
    marginVertical: 8,
    overflow: "hidden",
  },
  itemImageContainer: {
    borderRadius: 10,
    height: 150,
    width: "100%",
  },
  itemImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  itemTextContainer: {
    alignItems: "flex-start",
    padding: 8,
    gap: 4,
  },
  itemTitle: {
    fontSize: 16,
  },
  itemPrice: {
    fontWeight: 800,
  },
});
