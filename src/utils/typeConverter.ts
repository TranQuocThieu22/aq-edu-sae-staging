export const utils_typeConverter_EnumToOptions = (enumObj: object) => {
    return Object.entries(enumObj)
        .filter(([key]) => isNaN(Number(key))) // Loại bỏ các key là số
        .map(([label, value]) => ({ value: String(value), label }));
};

export const utils_typeConverter_GetLabelByValue = (data: Record<number, string>, value?: number | string): string => {
    const numericValue = Number(value); // Chuyển về number
    return data[numericValue] || "Không xác định";
};

export const utils_typeConverter_getKeyByValue = <K extends string | number, V>(obj: Record<K, V>, value: V): K | undefined => {
    return (Object.entries(obj) as [K, V][]).find(([_, v]) => v === value)?.[0];
};
