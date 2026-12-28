import { Suspense } from 'react';
import { createBrowserRouter, Navigate, type RouteObject } from 'react-router-dom';
import { MainLayout } from '@/app/layouts/MainLayout';
import { AdminLayout } from '@/app/layouts/AdminLayout';
import { Home } from '@/pages/Home';
import { PageSkeleton } from '@/components/ui/Skeleton';
import { RequireAdmin } from './guards';
import { lazyWithRetry } from './lazyWithRetry';
import { RouteErrorBoundary } from './RouteErrorBoundary';

const Explore = lazyWithRetry(() => import('@/pages/Explore').then((m) => ({ default: m.Explore })));
const Latest = lazyWithRetry(() => import('@/pages/Latest').then((m) => ({ default: m.Latest })));
const Search = lazyWithRetry(() => import('@/pages/Search').then((m) => ({ default: m.Search })));
const MangaDetails = lazyWithRetry(() => import('@/pages/MangaDetails').then((m) => ({ default: m.MangaDetails })));
const Reader = lazyWithRetry(() => import('@/pages/Reader').then((m) => ({ default: m.Reader })));
const Library = lazyWithRetry(() => import('@/pages/Library').then((m) => ({ default: m.Library })));
const History = lazyWithRetry(() => import('@/pages/History').then((m) => ({ default: m.History })));
const Profile = lazyWithRetry(() => import('@/pages/Profile').then((m) => ({ default: m.Profile })));
const NotFound = lazyWithRetry(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })));
const AdminDashboard = lazyWithRetry(() => import('@/pages/Admin/Dashboard').then((m) => ({ default: m.AdminDashboard })));
const AdminManga = lazyWithRetry(() => import('@/pages/Admin/Manga').then((m) => ({ default: m.AdminManga })));
const AdminChapters = lazyWithRetry(() => import('@/pages/Admin/Chapters').then((m) => ({ default: m.AdminChapters })));
const AdminGenres = lazyWithRetry(() => import('@/pages/Admin/Genres').then((m) => ({ default: m.AdminGenres })));
const AdminUsers = lazyWithRetry(() => import('@/pages/Admin/Users').then((m) => ({ default: m.AdminUsers })));
const AdminModeration = lazyWithRetry(() => import('@/pages/Admin/Moderation').then((m) => ({ default: m.AdminModeration })));
const AdminFeatured = lazyWithRetry(() => import('@/pages/Admin/Featured').then((m) => ({ default: m.AdminFeatured })));
const AdminSections = lazyWithRetry(() => import('@/pages/Admin/Sections').then((m) => ({ default: m.AdminSections })));

const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/explore', element: <Explore /> },
      { path: '/latest', element: <Latest /> },
      { path: '/search', element: <Search /> },
      { path: '/manga/:slug', element: <MangaDetails /> },
      { path: '/library', element: <Library /> },
      { path: '/history', element: <History /> },
      { path: '/profile', element: <Profile /> },
      { path: '/login', element: <Navigate to="/" replace /> },
      { path: '/register', element: <Navigate to="/" replace /> },
      { path: '/forgot-password', element: <Navigate to="/" replace /> },
      { path: '/reset-password', element: <Navigate to="/" replace /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    path: '/read/:chapterId',
    errorElement: <RouteErrorBoundary />,
    element: (
      <Suspense fallback={<PageSkeleton />}>
        <Reader />
      </Suspense>
    ),
  },
  {
    path: '/admin',
    errorElement: <RouteErrorBoundary />,
    element: (
      <RequireAdmin>
        <AdminLayout />
      </RequireAdmin>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'manga', element: <AdminManga /> },
      { path: 'chapters', element: <AdminChapters /> },
      { path: 'genres', element: <AdminGenres /> },
      { path: 'users', element: <AdminUsers /> },
      { path: 'moderation', element: <AdminModeration /> },
      { path: 'featured', element: <AdminFeatured /> },
      { path: 'sections', element: <AdminSections /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
