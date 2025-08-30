export const recursiveMerge = <T>(obj: T, updates: DeepPartial<T>) => {
    for (const key in updates) {
        if (typeof updates[key] === 'object' && updates[key] !== null && typeof obj[key] === 'object' && obj[key] !== null) {
            recursiveMerge(obj[key], updates[key]);
        } else {
            obj[key as keyof T] = updates[key] as T[keyof T];
        }
    }
};
