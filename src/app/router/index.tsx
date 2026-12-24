import { lazy } from 'react';
import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { MainLayout } from '@/app/layouts/MainLayout';
import { AuthLayout } from '@/app/layouts/AuthLayout';
import { AdminLayout } from '@/app/layouts/AdminLayout';
import { RequireAdmin, RequireAuth } from './guards';
// Library and history are stored per device, so guests can use them too.

const Home = lazy(() => import('@/pages/Home').then((m) => ({ default: m.Home })));
const Explore = lazy(() => import('@/pages/Explore').then((m) => ({ default: m.Explore })));
const Latest = lazy(() => import('@/pages/Latest').then((m) => ({ default: m.Latest })));
const Search = lazy(() => import('@/pages/Search').then((m) => ({ default: m.Search })));
const MangaDetails = lazy(() => import('@/pages/MangaDetails').then((m) => ({ default: m.MangaDetails })));
const Reader = lazy(() => import('@/pages/Reader').then((m) => ({ default: m.Reader })));
const Library = lazy(() => import('@/pages/Library').then((m) => ({ default: m.Library })));
const History = lazy(() => import('@/pages/History').then((m) => ({ default: m.History })));
const Profile = lazy(() => import('@/pages/Profile').then((m) => ({ default: m.Profile })));
const Login = lazy(() => import('@/pages/Auth/Login').then((m) => ({ default: m.Login })));
const Register = lazy(() => import('@/pages/Auth/Register').then((m) => ({ default: m.Register })));
const ForgotPassword = lazy(() => import('@/pages/Auth/ForgotPassword').then((m) => ({ default: m.ForgotPassword })));
const ResetPassword = lazy(() => import('@/pages/Auth/ResetPassword').then((m) => ({ default: m.ResetPassword })));
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })));
const AdminDashboard = lazy(() => import('@/pages/Admin/Dashboard').then((m) => ({ default: m.AdminDashboard })));
const AdminManga = lazy(() => import('@/pages/Admin/Manga').then((m) => ({ default: m.AdminManga })));
const AdminChapters = lazy(() => import('@/pages/Admin/Chapters').then((m) => ({ default: m.AdminChapters })));
const AdminGenres = lazy(() => import('@/pages/Admin/Genres').then((m) => ({ default: m.AdminGenres })));
const AdminUsers = lazy(() => import('@/pages/Admin/Users').then((m) => ({ default: m.AdminUsers })));
const AdminModeration = lazy(() => import('@/pages/Admin/Moderation').then((m) => ({ default: m.AdminModeration })));
const AdminFeatured = lazy(() => import('@/pages/Admin/Featured').then((m) => ({ default: m.AdminFeatured })));
const AdminSections = lazy(() => import('@/pages/Admin/Sections').then((m) => ({ default: m.AdminSections })));

const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/explore', element: <Explore /> },
      { path: '/latest', element: <Latest /> },
      { path: '/search', element: <Search /> },
      { path: '/manga/:slug', element: <MangaDetails /> },
      { path: '/library', element: <Library /> },
      { path: '/history', element: <History /> },
      { path: '/profile', element: <RequireAuth><Profile /></RequireAuth> },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    path: '/read/:chapterId',
    element: <Reader />,
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <Login /> },
      { path: '/register', element: <Register /> },
      { path: '/forgot-password', element: <ForgotPassword /> },
      { path: '/reset-password', element: <ResetPassword /> },
    ],
  },
  {
    path: '/admin',
    element: <RequireAdmin><AdminLayout /></RequireAdmin>,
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
