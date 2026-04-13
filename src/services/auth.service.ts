import { Api } from "./api.service";

export default {
    login: async (credenciales: any) => {
        return await Api().post("/auth/login", credenciales);
    },
    logout: async () => {
        return await Api().post("/auth/logout");
    },
    getUserInfo: async () => {
        return await Api().get("/admin/usuario/info");
    },
    getCanPermissions: async ($permiso: string) => {
        return await Api().get(`/admin/usuario/menu-permisos/${$permiso}`);
    },
};