import { useQuery } from "@tanstack/react-query"
import { UserApi } from "../services/users"

export const useGetAllUserApi = () => {
    return useQuery({
        queryKey:["user"],
        queryFn:UserApi.getAllUsers,
        select: (res) => res.data,
    })
}