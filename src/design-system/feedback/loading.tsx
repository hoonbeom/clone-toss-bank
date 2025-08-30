import { Portal } from '@radix-ui/react-portal';

export default function Loading() {
    return (
        <Portal>
            <div className="fixed inset-0 flex items-center justify-center">로딩!</div>
        </Portal>
    );
}
