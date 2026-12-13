import { BrowserRouter, Navigate, Routes, Route } from 'react-router';
import { SplashScreen } from './screens/SplashScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { EntrySetupScreen } from './screens/EntrySetupScreen';
import { RecentEntriesScreen } from './screens/RecentEntriesScreen';
import { DateSearchScreen } from './screens/DateSearchScreen';
import { TemplateSelectionScreen } from './screens/TemplateSelectionScreen';
import { WritingScreen } from './screens/WritingScreen';
import { EntryViewScreen } from './screens/EntryViewScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { NotFoundScreen } from './screens/NotFoundScreen';

export default function App() {
  return (
    <BrowserRouter>
      <div className="pp-app">
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/onboarding" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<WelcomeScreen />} />
          <Route path="/new" element={<EntrySetupScreen />} />
          <Route path="/write" element={<WritingScreen />} />
          <Route path="/write/:entryId" element={<WritingScreen />} />
          <Route path="/entry/:entryId" element={<EntryViewScreen />} />

          {/* Canonical routes — secondary screens are transitional prototype
              versions until their Phase 1+ redesigns land. */}
          <Route path="/archive" element={<RecentEntriesScreen />} />
          <Route path="/calendar" element={<DateSearchScreen />} />
          <Route path="/profile" element={<SettingsScreen />} />

          {/* Legacy prototype routes kept reachable during transition */}
          <Route path="/recent" element={<RecentEntriesScreen />} />
          <Route path="/date-search" element={<DateSearchScreen />} />
          <Route path="/template-selection" element={<TemplateSelectionScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />

          <Route path="*" element={<NotFoundScreen />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
