import ListHeader from "@/components/list-header";
import ProductListItem from "@/components/product-list.item";
import { PRODUCTS } from "@/constants/product";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";

const Home = () => {
  return (
    <View>
      <FlatList
        data={PRODUCTS}
        renderItem={({ item }) => <ProductListItem product={item} />}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={<ListHeader />}
        contentContainerStyle={styles.flatlistContent}
        columnWrapperStyle={styles.flatlistColumn}
        numColumns={2}
        style={{ paddingHorizontal: 10, paddingVertical: 5 }}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  flatlistContent: {
    paddingBottom: 20,
  },
  flatlistColumn: {
    justifyContent: "space-between",
  },
});
