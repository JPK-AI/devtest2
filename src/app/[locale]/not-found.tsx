import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
    return (
        <div className="flex min-h-[400px] flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">404</h1>
                <h2 className="text-2xl font-semibold tracking-tight">Page Not Found</h2>
                <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                    Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
                </p>
            </div>
            <Button asChild>
                <Link href="/">Go back home</Link>
            </Button>
        </div>
    );
}
