import baseAxios from '@/api/config/baseAxios';
import { IEventFile } from '@/interfaces/eventFile';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';

interface IBody {
    filePath: string;
}

export default function useQ_Event_GetFile({ body, options }: { body?: IBody, options?: Partial<UseQueryOptions<IEventFile, Error>> } = {}) {
    const query = useQuery<IEventFile>({
        queryKey: ["useQ_Event_GetFile", body],
        queryFn: async () => {
            const res = await baseAxios.get(`Event/GetFile?filePath=${body?.filePath}`)
            return res.data.data
        },
        ...options
    })
    return query
}