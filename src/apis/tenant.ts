import BASE_URL from "../congif";
import { useAuthStore } from "../store/authStore";

export interface TenantPayload {
    property_id: string;
    full_name: string;
    phone: string;
    email?: string | null;
    start_date: string; // ISO date format: "YYYY-MM-DD"
    end_date?: string | null;
    rent_amount: number;
    deposit_amount?: number | null;
    maintenance_applicable?: boolean | null;
    electricity_bill_applicable?: boolean | null;
    wifi_bill_applicable?: boolean | null;
    utility_bill_applicable?: boolean | null;
}

export const createTenant = async (payload: TenantPayload) => {
    try {
        // Get token from auth store
        const token = useAuthStore.getState().token;

        console.log("Creating tenant with payload:", payload);
        console.log("Using token:", token ? "Token present" : "No token");

        const headers: Record<string, string> = {
            "Content-Type": "application/json",
        };

        // Add Authorization header if token exists
        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }

        const res = await fetch(`${BASE_URL}/tenants`, {
            method: "POST",
            headers,
            body: JSON.stringify(payload),
        });

        const data = await res.json();
        console.log("Create tenant response:", data);
        return data;
    } catch (err) {
        console.log("Create Tenant Error:", err);
        return null;
    }
};


export const getPropertyTenants = async (propertyId: string) => {
    try {
        const token = useAuthStore.getState().token;

        const headers: Record<string, string> = {
            "Content-Type": "application/json",
        };

        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }

        const res = await fetch(`${BASE_URL}/tenants/${propertyId}/tenants`, {
            method: "GET",
            headers,
        });

        const data = await res.json();
        console.log("Get property tenants response:", data);
        return data;
    } catch (err) {
        console.log("Get Property Tenants Error:", err);
        return null;
    }
};

export const getAllTenants = async (skip: number = 0, limit: number = 10) => {
    try {
        const token = useAuthStore.getState().token;

        const headers: Record<string, string> = {
            "Content-Type": "application/json",
        };

        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }

        const res = await fetch(`${BASE_URL}/tenants-all?skip=${skip}&limit=${limit}`, {
            method: "GET",
            headers,
        });

        const data = await res.json();
        console.log("Get all tenants response:", data);
        return data;
    } catch (err) {
        console.log("Get All Tenants Error:", err);
        return null;
    }
};