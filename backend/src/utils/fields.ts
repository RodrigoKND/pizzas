export const validFields = (fields: string[]): boolean => {
    return fields.every((field) => field.trim() !== '');
};