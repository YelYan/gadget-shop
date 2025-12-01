import { PRODUCTS } from "@/constants/product";
import { Redirect, Stack, useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useToast } from "react-native-toast-notifications";

const ProductDetails = () => {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const toast = useToast();

  const product = PRODUCTS.find((product) => product.slug === slug);

  if (!product) {
    toast.show("Product not found.", { type: "danger" });
    return <Redirect href={"/"} />;
  }
  return (
    <View>
      <Stack.Screen options={{ title: product?.title }} />
    </View>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({});
