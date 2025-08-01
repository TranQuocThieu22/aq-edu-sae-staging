interface IBaseEntity {
    id?: number,
    code?: string,
    name?: string,
    concurrencyStamp?: string,
    isEnabled?: boolean,
}

interface IBaseBody {
    pageSize?: number,
    pageNumber?: number
}