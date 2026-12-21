import { ApiClientError } from "@services";
import { authApi } from "@features/auth/api";
import { isMember } from "@features/auth/utils";

export async function bootstrap(){
    try{
        return await authApi.me();
    }catch(error){
        if(!(error instanceof ApiClientError) || error.status !== 401){
            throw error;
        }
    }

    if(isMember()){
        throw new ApiClientError(401, "UNAUTHORIZED", "Session ended");
    }

    return (await authApi.guest()).user;
}