import baseAxios from "@/api/config/baseAxios";
import { useMutation } from "@tanstack/react-query";

interface IStudentEventParticipationCreate {
  StudentId: number;
  EventId: number;
  Point: string;
}

export default function useM_StudentsActivityParticipation_Create() {
  const mutation = useMutation({
    mutationFn: async (body: IStudentEventParticipationCreate) => {
      const res = await baseAxios.post("/StudentsActivityParticipation/Create", body)
      return res
    }
  })
  return mutation
}