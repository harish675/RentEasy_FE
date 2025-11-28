import BASE_URL from "../congif";
import { useAuthStore } from "../store/authStore";

export interface PropertyPayload {
    name: string;
    address: string;
    monthly_rent: number;
    type_of_property: "SEMI_FURNISHED" | "UNFURNISHED" | "FULLY_FURNISHED";
    preference: "FAMILY" | "FEMALE" | "BACHELORS" | "COMPANY";
    due_date?: number | null;
    notes?: string | null;
    image_url?: string[];
    maintenance_amount?: number | null;
    deposit_amount?: number | null;
    electricity_bill?: number | null;
    wifi_bill?: number | null;
    other_utility_amount?: number | null;
    flat_number?: number | null;
}

export const createProperty = async (payload: PropertyPayload) => {
    try {
        // Get token from auth store
        const token = useAuthStore.getState().token;

        console.log("Creating property with payload:", payload);
        console.log("Using token:", token ? "Token present" : "No token");

        const headers: Record<string, string> = {
            "Content-Type": "application/json",
        };

        // Add Authorization header if token exists
        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }

        const res = await fetch(`${BASE_URL}/property`, {
            method: "POST",
            headers,
            body: JSON.stringify(payload),
        });

        const data = await res.json();
        console.log("Create property response:", data);
        return data;
    } catch (err) {
        console.log("Create Property Error:", err);
        return null;
    }
};

export const getAllProperties = async () => {
    try {
        // Get token from auth store
        const token = useAuthStore.getState().token;

        console.log("Fetching all properties...");
        console.log("Using token:", token ? "Token present" : "No token");

        const headers: Record<string, string> = {
            "Content-Type": "application/json",
        };

        // Add Authorization header if token exists
        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }

        const res = await fetch(`${BASE_URL}/property`, {
            method: "GET",
            headers,
        });

        const data = await res.json();
        console.log("Get properties response:", data);
        return data;
    } catch (err) {
        console.log("Get Properties Error:", err);
        return null;
    }
};
