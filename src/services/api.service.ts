import axios from "axios";
import { env } from "@/config/env";

export const URL_BASE = env.API_BASE_URL;

function Api() {
    const token = localStorage.getItem("token");

    const api = axios.create({
        baseURL: URL_BASE,
        headers: {
            Accept: "application/json",
            Authorization: "Bearer " + token,
        },
    });

    api.interceptors.response.use(
        (response) => {
            return response;
        },
        (error) => {
            // error de autenticación
            if (error.response.status === 401) {
                localStorage.removeItem("token");

                window.location.href = "/auth/login";
            }
            return Promise.reject(error);
        },
    );

    return api;
}

function ApiUpload(system_id?: string) {
    const token = localStorage.getItem("token");

    const api = axios.create({
        baseURL: URL_BASE,
        headers: {
            "Content-Type": "multipart/form-data",
            Authorization: "Bearer " + token,
            "X-Sistema-Id": system_id || "",
        },
    });

    api.interceptors.response.use(
        (response) => {
            return response;
        },
        (error) => {
            // error de autenticación
            if (error.response.status === 401) {
                localStorage.removeItem("token");

                window.location.href = "/auth/login";
            }
            return Promise.reject(error);
        },
    );

    return api;
}

export { Api, ApiUpload };