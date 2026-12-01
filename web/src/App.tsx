import { Navigate, Route, Routes } from 'react-router-dom';

import { DashboardLayout } from './dashboard/DashboardLayout';
import { AppProviders } from './providers/AppProviders';
import { DocumentationPage } from './pages/DocumentationPage';
import { PlannerPage } from './pages/PlannerPage';
import { StoreInspectPage } from './pages/StoreInspectPage';
import { TtsPlannerPage } from './pages/TtsPlannerPage';
import { SanitizationPage } from './pages/SanitizationPage';

export default function App() {
  return (
    <AppProviders>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<SanitizationPage />} />
          <Route path="tts-kitchen" element={<Navigate to="/" replace />} />
          <Route path="planner" element={<PlannerPage />} />
          <Route path="planner/store/:storeId" element={<StoreInspectPage />} />
          <Route path="planner-tts" element={<TtsPlannerPage />} />
          <Route path="documentation" element={<DocumentationPage />} />
        </Route>
      </Routes>
    </AppProviders>
  );
}
