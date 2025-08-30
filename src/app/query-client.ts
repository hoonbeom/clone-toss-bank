import { QueryClient } from '@tanstack/react-query';

export default new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: false,
            throwOnError: false
        },
        mutations: {
            retry: false,
            throwOnError: false
        }
    }
});
