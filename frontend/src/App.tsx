import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardHomePage from './pages/DashboardHomePage';
import AnonymousChatPage from './pages/AnonymousChatPage';
import StartupIdeasHubPage from './pages/StartupIdeasHubPage';
import TalentSearchPage from './pages/TalentSearchPage';
import ProjectCirclesPage from './pages/ProjectCirclesPage';
import CircleDetailPage from './pages/CircleDetailPage';
import ClubCollaborationPage from './pages/ClubCollaborationPage';
import AISuggestionsPage from './pages/AISuggestionsPage';
import ProfilePage from './pages/ProfilePage';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster />
    </>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => (
    <PublicLayout>
      <LandingPage />
    </PublicLayout>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: () => (
    <PublicLayout>
      <LoginPage />
    </PublicLayout>
  ),
});

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/signup',
  component: () => (
    <PublicLayout>
      <SignupPage />
    </PublicLayout>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: () => (
    <DashboardLayout>
      <DashboardHomePage />
    </DashboardLayout>
  ),
});

const anonymousChatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard/anonymous-chat',
  component: () => (
    <DashboardLayout>
      <AnonymousChatPage />
    </DashboardLayout>
  ),
});

const startupIdeasRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard/startup-ideas',
  component: () => (
    <DashboardLayout>
      <StartupIdeasHubPage />
    </DashboardLayout>
  ),
});

const talentSearchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard/talent-search',
  component: () => (
    <DashboardLayout>
      <TalentSearchPage />
    </DashboardLayout>
  ),
});

const projectCirclesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard/project-circles',
  component: () => (
    <DashboardLayout>
      <ProjectCirclesPage />
    </DashboardLayout>
  ),
});

const circleDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard/project-circles/$circleId',
  component: () => (
    <DashboardLayout>
      <CircleDetailPage />
    </DashboardLayout>
  ),
});

const clubCollaborationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard/club-collaboration',
  component: () => (
    <DashboardLayout>
      <ClubCollaborationPage />
    </DashboardLayout>
  ),
});

const aiSuggestionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard/ai-suggestions',
  component: () => (
    <DashboardLayout>
      <AISuggestionsPage />
    </DashboardLayout>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard/profile',
  component: () => (
    <DashboardLayout>
      <ProfilePage />
    </DashboardLayout>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  signupRoute,
  dashboardRoute,
  anonymousChatRoute,
  startupIdeasRoute,
  talentSearchRoute,
  projectCirclesRoute,
  circleDetailRoute,
  clubCollaborationRoute,
  aiSuggestionsRoute,
  profileRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
