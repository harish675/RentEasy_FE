import BASE_URL from "../congif";


export const sendOtp = async (mobile_number: string) => {
    try {
      console.log("base_url::::::::::::::::::",BASE_URL)
      const res = await fetch(`${BASE_URL}/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile_number: mobile_number }),
      });
  
      return await res.json();
    } catch (err) {
      console.log("Send OTP Error:", err);
      return null;
    }
  };
  

  export const verifyOtp = async (mobile: string, otp: string) => {
    try {
      const res = await fetch(`${BASE_URL}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mobile_number: mobile,
          otp: otp,
        }),
      });
  
      return await res.json();
    } catch (err) {
      console.log("Verify OTP Error:", err);
      return null;
    }
  };
  

  export const loginUser = async (mobile: string ,newOtp:string) => {
    try {
      const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile_number: mobile , otp:newOtp}),
      });
  
      return await res.json();
    } catch (err) {
      console.log("Login Error:", err);
      return null;
    }
  };