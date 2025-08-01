import baseAxios from "@/api/config/baseAxios"
import { IAcademicYear } from "@/interfaces/academicYear"
import { useQuery } from "@tanstack/react-query"

export default function useQ_AcademicYear_GetAll() {
  const query = useQuery<IAcademicYear[]>({
    queryKey: ["useQ_AcademicYear_GetAll"],
    queryFn: async () => {
      const res = await baseAxios.get("/AcademicYear/GetAll")
      return res.data.data
    }
  })
  return query
}