import Loading from '@/design-system/feedback/loading';
import { useIsFetching, useIsMutating } from '@tanstack/react-query';

export default function QueryLoadingBoundary() {
    const isFetching = useIsFetching();
    const isMutating = useIsMutating();

    if (isFetching + isMutating === 0) return null;

    return <Loading />;
}
