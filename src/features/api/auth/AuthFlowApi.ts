import httpClient from "@/features/api/httpClient.ts";
import {ENDPOINTS, LoginRequest, LoginResponse} from "@/features/api";
import {UpdateMeRequest} from "@/features/types/auth.type.ts";

const login = async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await httpClient.post<LoginResponse>(ENDPOINTS.AUTH.LOGIN, data);
    return response.data;
};

const updateMe = async (data: UpdateMeRequest) => {
    const response = await httpClient.put(ENDPOINTS.AUTH.UPDATE_ME, data);
    return response.data;
};

export default {
    login,
    updateMe,
};