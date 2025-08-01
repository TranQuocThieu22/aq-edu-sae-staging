import { useForm } from "@mantine/form";
import { useQuery } from "@tanstack/react-query";
import { MyActionIconUpdate, MyNumberInput, MySelect } from "aq-fe-framework/components";
import { IStudentParticipationViewModal } from "./Interfaces/IStudentParticipationViewModal";
import { IStudentViewModal } from "./Interfaces/IStudentViewModal";


export default function UpdateStudentParticipationButtonModal({ data }: { data: IStudentParticipationViewModal }) {

    const form = useForm<IStudentParticipationViewModal>({
        initialValues: data,
        validate: {
            id: (value) => value ? null : 'Không được để trống',
            diem: (value) => value ? null : 'Không được để trống',
        }
    });

    const studentQuery = useQuery<IStudentViewModal[]>({
        queryKey: ['Q_UpdateStudentPaticipation_StudentList'],
        queryFn: async () => {
            return mockStudentData || []
        },
    })

    return (
        <MyActionIconUpdate
            form={form}
            onSubmit={() => { }}
            title="Danh sách sinh viên tham gia"
        >
            <MySelect
                label='Sinh viên'
                data={
                    studentQuery.data?.map((studentEvent) => ({
                        value: (studentEvent.id ?? '').toString(),
                        label: `${studentEvent.maSV} - ${studentEvent.hoTen}`,
                    })) || []}
                onChange={(value) => {
                    form.setFieldValue('id', Number(value))
                }}
                value={form.values.id ? form.values.id.toString() : null}
                clearable={false}
                error={form.errors.id}
            />
            <MyNumberInput label="Điểm" {...form.getInputProps("diem")} min={0} />
        </MyActionIconUpdate>
    )
}



const mockStudentData: IStudentViewModal[] = [
    {
        id: 1,
        maSV: 'SV00001',
        hoTen: 'Tô Văn Ba',
    },
    {
        id: 2,
        maSV: 'SV00002',
        hoTen: 'Nguyễn Văn Hai',
    },
    {
        id: 3,
        maSV: 'SV00003',
        hoTen: 'Nguyễn Văn Một',
    },
    {
        id: 4,
        maSV: 'SV00004',
        hoTen: 'Nguyễn Văn Năm',
    },
    {
        id: 5,
        maSV: 'SV00005',
        hoTen: 'Nguyễn Văn Sáu',
    },
    {
        id: 6,
        maSV: 'SV00006',
        hoTen: 'Nguyễn Văn Bảy',
    },
]