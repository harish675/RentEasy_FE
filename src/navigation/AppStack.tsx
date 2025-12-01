import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/Home/HomeScreen";
import PropertyListScreen from "../screens/Property/PropertyListScreen";
import PropertyDetailsScreen from "../screens/Property/PropertyDetailsScreen";
import TenantListScreen from "../screens/Tenant/TenantListScreen";
import AllTenantsListScreen from "../screens/Tenant/AllTenantsListScreen";
import TenantDetailScreen from "../screens/Tenant/TenantDetailScreen";
import AddTenantScreen from "../screens/Property/AddTenantScreen";

import AddPropertyWrapper from "./AddPropertyNavigatorWrapper";

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="Home" component={HomeScreen} />

      <Stack.Screen
        name="PropertyList"
        component={PropertyListScreen}
        options={{ title: "All Properties" }}
      />

      <Stack.Screen
        name="PropertyDetails"
        component={PropertyDetailsScreen}
        options={{ title: "Property Details" }}
      />
      <Stack.Screen name="TenantList" component={TenantListScreen} />

      <Stack.Screen
        name="AllTenantsList"
        component={AllTenantsListScreen}
        options={{ title: "All Tenants" }}
      />

      <Stack.Screen
        name="TenantDetail"
        component={TenantDetailScreen}
        options={{ title: "Tenant Details" }}
      />

      {/* Add this */}
      <Stack.Screen
        name="AddPropertyFlow"
        component={AddPropertyWrapper}
      />

      <Stack.Screen
        name="AddTenant"
        component={AddTenantScreen}
        options={{ title: "Add Tenant" }}
      />
    </Stack.Navigator>
  );
}
