import axios from "axios";
export const http = axios.create({
    baseURL: "http://192.168.0.222:8088",
    headers: {"Content-Type": "application/json"},
})

// 