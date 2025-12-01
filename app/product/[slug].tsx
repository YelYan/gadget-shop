import { PRODUCTS } from "@/constants/product";
import { useCartStore } from "@/store/cart-store";
import { Redirect, Stack, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useToast } from "react-native-toast-notifications";

const ProductDetails = () => {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const toast = useToast();
  const { addItem } = useCartStore();

  const product = PRODUCTS.find((product) => product.slug === slug);

  // Local quantity for selection (starts at 1, not tied to cart until "Add to Cart" is pressed)
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    toast.show("Product not found.", { type: "danger" });
    return <Redirect href={"/"} />;
  }

  function increaseQuantity() {
    if (!product) return;
    if (quantity < product.maxQuantity) {
      setQuantity((prev) => prev + 1);
    } else {
      toast.show("Cannot add more than maximum quantity", {
        type: "warning",
        placement: "top",
        duration: 1500,
      });
    }
  }

  function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  }

  function addToCart() {
    if (!product) return;
    addItem({
      id: product.id,
      title: product.title,
      heroImage: product.heroImage,
      price: product.price,
      quantity,
      maxQuantity: product.maxQuantity,
    });
    toast.show("Added to cart", {
      type: "success",
      placement: "top",
      duration: 1500,
    });
    // Reset quantity after adding to cart
    setQuantity(1);
  }

  const totalPrice = (product.price * quantity).toFixed(2);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: product.title }} />

      {/* Hero image */}
      <Image source={product.heroImage} style={styles.heroImage} />

      {/* Product details */}
      <View style={styles.productContainer}>
        <Text style={styles.title}>Title: {product.title}</Text>
        <Text style={styles.slug}>Slug: {product.slug}</Text>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>
            Unit Price: ${product.price.toFixed(2)}
          </Text>
          <Text style={styles.price}>Total Price: ${totalPrice}</Text>
        </View>
      </View>

      {/* Product images */}
      <FlatList
        data={product.imagesUrl}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Image source={item} style={styles.image} />}
        horizontal
        showsHorizontalScrollIndicator={true}
        contentContainerStyle={styles.imagesContainer}
      />

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <Pressable
          style={[
            styles.quantityButton,
            quantity <= 1 && styles.disabledButton,
          ]}
          onPress={decreaseQuantity}
          disabled={quantity <= 1}
        >
          <Text style={styles.quantityButtonText}>-</Text>
        </Pressable>

        <Text style={styles.quantity}>{quantity}</Text>

        <Pressable
          style={[
            styles.quantityButton,
            quantity >= product.maxQuantity && styles.disabledButton,
          ]}
          onPress={increaseQuantity}
          disabled={quantity >= product.maxQuantity}
        >
          <Text style={styles.quantityButtonText}>+</Text>
        </Pressable>

        <Pressable style={styles.addToCartButton} onPress={addToCart}>
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  heroImage: {
    resizeMode: "cover",
    width: "100%",
    height: 200,
  },
  productContainer: {
    padding: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    marginVertical: 8,
  },
  slug: {
    fontSize: 18,
    color: "#555",
    marginBottom: 16,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  price: {
    fontWeight: "bold",
    color: "#000",
  },
  imagesContainer: {
    marginBottom: 16,
  },
  image: {
    width: 100,
    height: 100,
    marginRight: 8,
    borderRadius: 8,
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  quantityButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#007bff",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 8,
  },
  disabledButton: {
    backgroundColor: "#ccc",
  },
  quantityButtonText: {
    fontSize: 24,
    color: "#fff",
  },
  quantity: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 16,
  },
  addToCartButton: {
    flex: 1,
    backgroundColor: "#28a745",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 8,
  },
  addToCartText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
