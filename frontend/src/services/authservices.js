import { customFetch } from "@/utils/customFetch";

// SMS Authentication Functions
export const customRegister = async (email, name, password, additionalData = {}) => {
    try {
        const { data } = await customFetch.post("/auth/register", {
            email,
            name,
            password,
            ...additionalData,
        });
        return { data };
    } catch (error) {
        console.error("SMS Sign Up failed:", error);
        return { error };
    }
};

export const customLogin = async (email, password) => {
    try {
        console.log("api payload", email, password);
        const { data } = await customFetch.post("/auth/login", {
            email,
            password,
        });
        console.log("api data", data);
        if(data.success){
            return { data };
        }
    } catch (error) {
        console.error("Login failed:", error);
        return {error};
    }
};
export const customChangePassword = async ({oldPassword, newPassword}) => {
    console.log("api payload", oldPassword, newPassword);
    try {
        const { data } = await customFetch.post("/auth/change-password", {
            oldPassword,
            newPassword,
        });
        console.log("api response", data);
        return { data };
    } catch (error) {
        console.error("Change Password failed:", error);
        return { error };
    }
}

export const customIsUserLoggedIn = async () => {
    try {
        const { data } = await customFetch.get("/auth/is-user-logged-in");
        return { data };
    } catch (error) {
        console.error("Is User Logged In failed:", error);
        return { error };
    }
}

export const customLogout = async () => {
    try {
        const { data } = await customFetch.get("/auth/logout");
        return { data };
    } catch (error) {
        console.error("Logout failed:", error);
        return { error };
    }
};



