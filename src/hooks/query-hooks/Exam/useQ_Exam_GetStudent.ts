import baseAxios from '@/api/config/baseAxios'
import { useQuery } from '@tanstack/react-query'

export interface IExam_GetStudent extends IBaseEntity {
    user: IUser
    courseSection?: ICourseSection
    courseTimeCluster?: ICourseTimeClusters
    receiptType?: number
    receiptCode?: string
    receiptPrice?: string
    receiptLink?: string
    isCheck?: boolean
    note?: string
    exam?: IExam
}
interface IBody extends IBaseBody {
    courseSectionId?: number
    courseTimeCluster?: ICourseTimeClusters

}
export default function useQ_Exam_GetStudent({ body }: { body: IBody }) {
    const query = useQuery<IExam_GetStudent[]>({
        queryKey: ["useQ_Exam_GetStudent"],
        queryFn: async () => {
            const res = await baseAxios.post("/Exam/GetStudent", body)
            if (res.data.isSuccess == false) throw Error("Đã có lỗi xảy ra!")
            return res.data.data
        }
    })
    return query
}
