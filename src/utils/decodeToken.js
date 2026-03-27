import { jwtDecode } from "jwt-decode";

export const decodeToken = (token) => {
  if (!token) {
    console.log("No token received");
    return null;
  }

  const decode = jwtDecode(token);
  console.log(decode);

  try {
    const decoded = jwtDecode(token);
    console.log("Decoded:", decoded);

    return {
      user: {
        id: decoded.id,
        name: decoded.name,
      },
      role: decoded.role,
    };
  } catch (error) {
    console.log("Token decode failed", error);
    return null;
  }
};