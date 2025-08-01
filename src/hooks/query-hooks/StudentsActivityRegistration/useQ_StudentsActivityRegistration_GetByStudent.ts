import baseAxios from "@/api/config/baseAxios";
import { IStudentEvent } from "@/interfaces/StudentEvent";
import { useQuery } from "@tanstack/react-query";

interface IParams {
    studentId?: number
    standardId?: number
}

export default function useQ_StudentsActivityRegistration_GetByStudent(params: IParams) {
    const query = useQuery<IStudentEvent[]>({
        queryKey: ["useQ_StudentsActivityRegistration_GetByStudent", params],
        queryFn: async () => {
            const res = await baseAxios.get("/StudentsActivityRegistration/GetByStudent", {
                params
            })
            return res.data.data
        },
    })
    return query
}