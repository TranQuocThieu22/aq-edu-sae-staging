import baseAxios from "@/api/config/baseAxios";
import { IFaculty } from "@/interfaces/faculty";
import { useQuery } from "@tanstack/react-query";

export default function useQ_Faculty_GetAll() {
    const query = useQuery<IFaculty[]>({
        queryKey: ["useQ_Faculty_GetAll"],
        queryFn: async () => {
            const res = await baseAxios.get("/Faculty/GetAll")
            return res.data.data
        },
    })
    return query
}