import { Navigate, Route, Routes } from 'react-router';
import { Toaster } from 'sonner';
import { AppLayout } from './components/app-layout';
import { NotFoundState } from './components/states';
import { AuthPage } from './pages/auth-page';
import { DashboardPage } from './pages/dashboard-page';
import { ProfilePage } from './pages/profile-page';
import { ProjectDetailPage } from './pages/project-detail-page';
import { ProjectsPage } from './pages/projects-page';
import { TaskDetailPage } from './pages/task-detail-page';

function App() {
  return (
    <>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate replace to="/dashboard" />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:projectId" element={<ProjectDetailPage />} />
          <Route path="projects/:projectId/tasks/:taskId" element={<TaskDetailPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundState />} />
        </Route>
        <Route path="login" element={<AuthPage mode="login" />} />
        <Route path="register" element={<AuthPage mode="register" />} />
      </Routes>
      <Toaster position="top-right" richColors />
    </>
  );
}

export default App;
