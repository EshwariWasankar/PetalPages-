import { useEffect } from 'react';
import { BrowserRouter, Navigate, Routes, Route } from 'react-router';
import { DiaryProvider, useDiary } from './state/DiaryContext';
import { audio } from '../services/audio/AudioManager';
import { SplashScreen } from './screens/SplashScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { EntrySetupScreen } from './screens/EntrySetupScreen';
import { WritingScreen } from './screens/WritingScreen';
import { EntryViewScreen } from './screens/EntryViewScreen';
import { ArchiveScreen } from './screens/ArchiveScreen';
import { CalendarScreen } from './screens/CalendarScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { ReflectionsScreen } from './screens/ReflectionsScreen';
import { TrashScreen } from './screens/TrashScreen';
import { NotFoundScreen } from './screens/NotFoundScreen';

/** Keeps the centralized AudioManager in sync with persisted preferences. */
function AudioBridge() {
  const { settings } = useDiary();
  useEffect(() => {
    audio.configure({
      signatureMusic: settings.signatureMusic,
      signatureTrackId: settings.signatureTrackId,
      signatureVolume: settings.signatureVolume,
      soundscapesEnabled: settings.soundscapesEnabled,
      interfaceSounds: settings.interfaceSounds,
      sfxVolume: settings.sfxVolume,
      messageSounds: settings.messageSounds,
    });
  }, [settings]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <DiaryProvider>
      <AudioBridge />
      <div className="pp-app">
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/onboarding" element={<OnboardingScreen />} />
          <Route path="/home" element={<WelcomeScreen />} />
          <Route path="/new" element={<EntrySetupScreen />} />
          <Route path="/write" element={<WritingScreen />} />
          <Route path="/write/:entryId" element={<WritingScreen />} />
          <Route path="/entry/:entryId" element={<EntryViewScreen />} />

          {/* Primary destinations */}
          <Route path="/archive" element={<ArchiveScreen />} />
          <Route path="/calendar" element={<CalendarScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />

          {/* Secondary screens */}
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="/reflections" element={<ReflectionsScreen />} />
          <Route path="/trash" element={<TrashScreen />} />

          {/* Legacy prototype routes redirect to canonical screens */}
          <Route path="/recent" element={<Navigate to="/archive" replace />} />
          <Route path="/date-search" element={<Navigate to="/calendar" replace />} />
          <Route path="/template-selection" element={<Navigate to="/new" replace />} />

          <Route path="*" element={<NotFoundScreen />} />
        </Routes>
      </div>
      </DiaryProvider>
    </BrowserRouter>
  );
}
