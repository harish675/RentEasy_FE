import BASE_URL from "../congif";
import { useAuthStore } from "../store/authStore";

export const createRentPayment = async (payload: {
    tenant_id: string;
    electricity_amount?: number;
    wifi_amount?: number;
    utility_amount?: number;
    maintenance_amount?: number;
    payment_due_date?: string;
}) => {
    try {
        const token = useAuthStore.getState().token;

        const headers: Record<string, string> = {
            "Content-Type": "application/json",
        };

        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }

        const res = await fetch(`${BASE_URL}/rent-payments/create`, {
            method: "POST",
            headers,
            body: JSON.stringify(payload),
        });

        const data = await res.json();
        console.log("Create rent payment response:", data);
        return data;
    } catch (err) {
        console.log("Create Rent Payment Error:", err);
        return null;
    }
};

export const getRentPaymentDetails = async (tenantId: string, month: string) => {
    try {
        const token = useAuthStore.getState().token;

        const headers: Record<string, string> = {
            "Content-Type": "application/json",
        };

        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }

        const res = await fetch(`${BASE_URL}/rent-payments/${tenantId}/${encodeURIComponent(month)}`, {
            method: "GET",
            headers,
        });

        const data = await res.json();
        console.log("Get rent payment details response:", data);
        return data;
    } catch (err) {
        console.log("Get Rent Payment Details Error:", err);
        return null;
    }
};
