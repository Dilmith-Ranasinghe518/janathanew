import { PageLoader } from '@/components/Loader';

// Shown by the App Router while a page is loading during navigation
export default function Loading() {
  return <PageLoader className="min-h-[60vh]" />;
}
