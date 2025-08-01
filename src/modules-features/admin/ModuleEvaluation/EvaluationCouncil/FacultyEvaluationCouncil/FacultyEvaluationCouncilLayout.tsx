import { service_class } from "@/api/services/service_class";
import { service_faculty } from "@/api/services/service_faculty";
import { service_majors } from "@/api/services/service_majors";
import { service_ranking } from "@/api/services/service_ranking";
import { Grid, Text } from "@mantine/core";
import { MyFlexColumn, MySelect } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useEffect, useState } from "react";
import FacultyEvaluationCouncilTable from "./FacultyEvaluationCouncilTable";

export default function FacultyEvaluationCouncilLayout() {
    const [facultySelect, setFacultySelect] = useState<number | null>(null);
    const [classSelect, setClassSelect] = useState<number | null>(null);
    const [majorsSelect, setMajorsSelect] = useState<number | null>(null);

    const queryRankingStudentTracking = useMyReactQuery({
        queryKey: ["F_jx2tw5dmae_Layout_StudentTracking", facultySelect, classSelect, majorsSelect],
        axiosFn: () => service_ranking.getStudentTracking(
            {
                facultyId: facultySelect ? facultySelect : undefined,
                classid: classSelect ? classSelect : undefined,
                majorsId: majorsSelect ? majorsSelect : undefined,
                pageNumber: 1,
                pageSize: undefined
            },
        ),
        options: {
            enabled: !!facultySelect,
        }
    });


    const queryClassFindBy = useMyReactQuery({
        queryKey: ["queryClassFindBy", facultySelect],
        axiosFn: () => service_class.findBy({
            searchText: facultySelect !== undefined ? String(facultySelect) : undefined,
            pageSize: undefined,
            pageNumber: 1
        }),
        options: {
            enabled: !!facultySelect
        }
    })

    const queryMajorsFindBy = useMyReactQuery({
        queryKey: ["queryMajorsFindBy", classSelect],
        axiosFn: () => service_majors.findby({
            searchText: classSelect !== undefined ? String(classSelect) : undefined,
            pageSize: undefined,
            pageNumber: 1
        }),
        options: {
            enabled: !!classSelect,
        }
    })

    const queryFacultyGetAll = useMyReactQuery({
        queryKey: ["faculty"],
        axiosFn: () => service_faculty.getAll()
    })

    useEffect(() => {
        if (!facultySelect && queryFacultyGetAll.data && queryFacultyGetAll.data.length > 0) {
            setFacultySelect(queryFacultyGetAll.data[0].id ?? null);
        }
    }, [queryFacultyGetAll.data]);

    return (
        <MyFlexColumn >
            <Grid>
                <Grid.Col span={{ base: 12, md: 4 }}>
                    <MySelect
                        label="Chọn khoa"
                        placeholder="Chọn khoa"
                        data={queryFacultyGetAll.data
                            ? queryFacultyGetAll.data.map((item) => ({ value: String(item.id), label: `${item.code} - ${item.name}` || '' }))
                            : []}
                        onChange={(value) => {
                            setFacultySelect(value ? Number(value) : null);
                            setClassSelect(null);
                            setMajorsSelect(null);
                        }}
                        value={facultySelect ? String(facultySelect) : null}
                        clearable={false}
                    />
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 4 }}>
                    <MySelect
                        label="Chọn lớp"
                        placeholder="Chọn lớp"
                        data={queryClassFindBy.data
                            ? queryClassFindBy.data.map((item) => ({ value: String(item.id), label: `${item.code} - ${item.name}` || '' }))
                            : []}
                        onChange={(value) => {
                            if (!value && majorsSelect) {
                                setMajorsSelect(null);
                            }
                            setClassSelect(value ? Number(value) : null);
                        }}
                        value={classSelect ? String(classSelect) : null}
                    />
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 4 }}>
                    <MySelect
                        label="Chọn chuyên ngành"
                        placeholder="Chọn chuyên ngành"
                        data={queryMajorsFindBy.data
                            ? queryMajorsFindBy.data.map((item) => ({ value: String(item.id), label: `${item.code} - ${item.name}` || '' }))
                            : []}
                        onChange={(value) => {
                            setMajorsSelect(value ? Number(value) : null);
                        }}
                        value={majorsSelect ? String(majorsSelect) : null}
                    />
                </Grid.Col>
            </Grid>
            {queryRankingStudentTracking.isLoading && <Text fs={'md'} fw={500} mt={10}>Đang tải dữ liệu...</Text>}
            {queryRankingStudentTracking.isError && <Text fs={'md'} fw={500} mt={10}>Có lỗi xảy ra</Text>}
            {queryRankingStudentTracking.data && <FacultyEvaluationCouncilTable data={queryRankingStudentTracking.data} />}
        </MyFlexColumn>
    )
}