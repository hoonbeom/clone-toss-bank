import { queryOptions } from '@tanstack/react-query';

export const contentsQueries = {
    all: () => ['contents'],

    getContents: () =>
        queryOptions({
            queryKey: [...contentsQueries.all(), 'query-keys'],
            queryFn: () => {}
        })
};
