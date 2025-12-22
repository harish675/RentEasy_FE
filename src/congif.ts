import { Platform } from "react-native";
import Constants from "expo-constants";

const LOCAL_IP = "192.168.1.6";  // your laptop IP
const PORT = 8000;
const API_PREFIX = "/rent-easy/api";

let BASE_URL = "";

console.log("🔍 Platform:", Platform.OS);
console.log("🔍 hostUri:", Constants.expoConfig?.hostUri);

// Android Emulator
if (Platform.OS === "android" && !Constants.expoConfig?.hostUri) {
    BASE_URL = `http://10.0.2.2:${PORT}${API_PREFIX}`;
    console.log("📱 Using Android Emulator config");
}
// Expo Go on real device
else if (Constants.expoConfig?.hostUri) {
    const host = Constants.expoConfig.hostUri.split(":")[0];
    BASE_URL = `http://${host}:${PORT}${API_PREFIX}`;
    console.log("📱 Using Expo Go real device config, host:", host);
}
// iOS Simulator or fallback
else {
    BASE_URL = `http://${LOCAL_IP}:${PORT}${API_PREFIX}`;
    console.log("📱 Using fallback config");
}

console.log("🌐 BASE_URL:", BASE_URL);

export default BASE_URL;
