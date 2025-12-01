import { Stack } from "expo-router";
import { ToastProvider } from "react-native-toast-notifications";

export default function RootLayout() {
  return (
    <ToastProvider>
      <Stack>
        <Stack.Screen
          name="(shop)"
          options={{
            title: "shop",
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="categories"
          options={{
            title: "Categories",
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="product"
          options={{
            title: "Product",
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="cart"
          options={{
            title: "Shopping Cart",
            presentation: "modal",
          }}
        />
        <Stack.Screen
          name="auth"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </ToastProvider>
  );
}
