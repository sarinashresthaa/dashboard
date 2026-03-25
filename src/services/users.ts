import axios from "axios"
import type { IUser } from "../@types/users.types"
import { ENDPOINTS } from "../constants/endpoints"

export const UserApi = {
    
    getAllUsers: async () =>{
        return await axios.get<IUser[]>(ENDPOINTS.GET_ALL);
    }

}