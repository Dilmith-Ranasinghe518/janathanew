import React, { Component, type ComponentType, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import '../css/app.css';
import { Layout } from '@/Layout';
import ErrorPage from '@/pages/error';

// Each page is its own download, so visitors never load the admin portal's code
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const pages: Record<string, () => Promise<{ default: ComponentType<any> }>> = {
  home: () => import('@/components/HomeClient'),
  parts: () => import('@/components/PartsCatalogClient'),
  part: () => import('@/components/PartDetailClient'),
  'shop-by-model': () => import('@/components/ShopByModelClient'),
  model: () => import('@/pages/model'),
  about: () => import('@/pages/about'),
  contact: () => import('@/pages/contact'),
  tracking: () => import('@/pages/tracking'),
  portal: () => import('@/pages/portal'),
  'legal/privacy-policy': () => import('@/pages/legal/privacy-policy'),
  'legal/terms-of-service': () => import('@/pages/legal/terms-of-service'),
  'legal/warranty-policy': () => import('@/pages/legal/warranty-policy'),
  'not-found': () => import('@/pages/not-found'),
};

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <ErrorPage reset={() => window.location.reload()} /> : this.props.children;
  }
}

const { page, props } = JSON.parse(document.getElementById('page-data')!.textContent!);

// Laravel's HTML stays visible until the page's code is ready
pages[page]().then(({ default: Page }) => {
  createRoot(document.getElementById('root')!).render(
    <Layout>
      <ErrorBoundary>
        <Page {...props} />
      </ErrorBoundary>
    </Layout>
  );
});
