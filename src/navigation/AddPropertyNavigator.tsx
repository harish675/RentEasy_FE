import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AddPropertyStep1 from "../screens/Property/AddPropertyStep1";
import AddPropertyStep2 from "../screens/Property/AddPropertyStep2";
import AddPropertyStep3 from "../screens/Property/AddPropertyStep3";
import AddPropertyStep4 from "../screens/Property/AddPropertyStep4";
import ReviewSubmitScreen from "../screens/Property/AddPropertyReview";

const Stack = createNativeStackNavigator();

export default function AddPropertyNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AddStep1" component={AddPropertyStep1} />
      <Stack.Screen name="AddStep2" component={AddPropertyStep2} />
      <Stack.Screen name="AddStep3" component={AddPropertyStep3} />
      <Stack.Screen name="AddStep4" component={AddPropertyStep4} />
      <Stack.Screen name="AddReview" component={ReviewSubmitScreen} />
    </Stack.Navigator>
  );
}
