import { CATEGORIES } from "@/constants/categories";
import { useCartItemCount } from "@/store/cart-store";
import { FontAwesome } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const ListHeader = () => {
  const itemCount = useCartItemCount();
  function handleSignOut() {
    console.log("press sign out");
  }
  return (
    <View style={styles.headerContainer}>
      <View style={styles.headerTop}>
        <View style={styles.headerLeft}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: "https://placehold.co/400" }}
              style={styles.avatarImage}
            />
            <Text style={styles.avatarText}>Hello Yel Yan</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <Link asChild href={`/cart`}>
            <Pressable>
              {({ pressed }) => (
                <View>
                  <FontAwesome
                    name="shopping-cart"
                    size={25}
                    color="gray"
                    style={{ opacity: pressed ? 0.5 : 1 }}
                  />
                  <View style={styles.badgeContainer}>
                    <Text style={styles.badgeCount}>{itemCount}</Text>
                  </View>
                </View>
              )}
            </Pressable>
          </Link>
          <Pressable onPress={handleSignOut} style={styles.signoutBtn}>
            <FontAwesome name="sign-out" size={25} color={"red"} />
          </Pressable>
        </View>
      </View>
      <View style={styles.heroContainer}>
        <Image
          style={styles.heroImage}
          source={require("@/assets/images/hero.png")}
        />
      </View>
      <View style={styles.categoryConatiner}>
        <View>
          <Text style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>
            Categories
          </Text>
        </View>
        <FlatList
          data={CATEGORIES}
          horizontal
          renderItem={({ item }) => (
            <Link asChild href={`/categories/${item.slug}`}>
              <Pressable style={styles.category}>
                <Image
                  source={{ uri: item.imageUrl }}
                  style={styles.categoryImage}
                />
                <Text style={styles.categoryText}>{item.name}</Text>
              </Pressable>
            </Link>
          )}
          keyExtractor={(item) => item.name}
          showsHorizontalScrollIndicator={true}
        />
      </View>
    </View>
  );
};

export default ListHeader;

const styles = StyleSheet.create({
  headerContainer: {
    gap: 20,
    marginBottom: 10,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  avatarImage: {
    width: 40,
    height: 40,
    resizeMode: "cover",
    borderRadius: "100%",
  },
  avatarText: {
    fontSize: 16,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  badgeContainer: {
    position: "absolute",
    top: -5,
    right: 10,
    backgroundColor: "#1BC464",
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeCount: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  signoutBtn: {
    padding: 10,
  },
  heroContainer: {
    width: "100%",
    height: 200,
  },
  heroImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    borderRadius: 20,
  },
  categoryConatiner: {},
  category: {
    width: 100,
    height: 100,
    alignItems: "center",
    gap: 6,
  },
  categoryImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  categoryText: {
    textAlign: "center",
  },
});
