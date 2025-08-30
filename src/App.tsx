import { QueryClientProvider } from '@tanstack/react-query';
import AppRoutes from './app/routes';
import queryClient from '@/app/query-client';
import QueryLoadingBoundary from '@/app/boundary/query-loading-boundary';

export default function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <AppRoutes />
            <QueryLoadingBoundary />
        </QueryClientProvider>
    );
}
