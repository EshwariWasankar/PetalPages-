import { BrowserRouter, Routes, Route } from 'react-router';
import { SplashScreen } from './screens/SplashScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { RecentEntriesScreen } from './screens/RecentEntriesScreen';
import { DateSearchScreen } from './screens/DateSearchScreen';
import { TemplateSelectionScreen } from './screens/TemplateSelectionScreen';
import { WritingScreen } from './screens/WritingScreen';
import { EntryViewScreen } from './screens/EntryViewScreen';
import { SettingsScreen } from './screens/SettingsScreen';

export default function App() {
  return (
    <BrowserRouter>
      <div className="size-full overflow-auto">
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/home" element={<WelcomeScreen />} />
          <Route path="/recent" element={<RecentEntriesScreen />} />
          <Route path="/date-search" element={<DateSearchScreen />} />
          <Route path="/template-selection" element={<TemplateSelectionScreen />} />
          <Route path="/write" element={<WritingScreen />} />
          <Route path="/entry/:entryId" element={<EntryViewScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}