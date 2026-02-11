import React, { useState, useCallback, useEffect } from 'react';
import { Screen, TestMode, TestResult, StorageData } from './types';
import { createResult } from './utils/sense-engine';
import { saveResult, getAllRecords } from './utils/storage';
import { useInterstitialAd } from './hooks/useInterstitialAd';
import { DeviceViewport } from './components/DeviceViewport';
import { HomeScreen } from './components/HomeScreen';
import { TestScreen } from './components/TestScreen';
import { ResultScreen } from './components/ResultScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { EyeIcon } from './components/BrandIcons';

const AD_GROUP_ID = 'ait.v2.live.007845c33f694933';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('home');
  const [currentMode, setCurrentMode] = useState<TestMode>('time');
  const [lastResult, setLastResult] = useState<TestResult | null>(null);
  const [records, setRecords] = useState<StorageData>({});
  const [isReady, setIsReady] = useState(false);

  const { loading: adLoading, showAd } = useInterstitialAd(AD_GROUP_ID);

  useEffect(() => {
    const init = async () => {
      const data = await getAllRecords();
      setRecords(data);
      setIsReady(true);
    };
    init();
  }, []);

  const refreshRecords = useCallback(async () => {
    const data = await getAllRecords();
    setRecords(data);
  }, []);

  const handleStartTest = useCallback((mode: TestMode) => {
    setCurrentMode(mode);
    setScreen('test');
  }, []);

  const handleTestComplete = useCallback(
    async (trials: number[]) => {
      const result = createResult(currentMode, trials);
      setLastResult(result);
      await saveResult(result);
      await refreshRecords();
      setScreen('result');
    },
    [currentMode, refreshRecords]
  );

  const handleTestBack = useCallback(() => {
    setScreen('home');
  }, []);

  const handleRetry = useCallback(() => {
    setScreen('test');
  }, []);

  const handleOtherMode = useCallback(() => {
    setScreen('home');
  }, []);

  const handleOpenProfile = useCallback(() => {
    showAd({
      onDismiss: () => {
        setScreen('profile');
      },
    });
  }, [showAd]);

  const handleProfileBack = useCallback(() => {
    setScreen('home');
  }, []);

  if (!isReady) {
    return (
      <>
        <DeviceViewport />
        <div className="app">
          <div className="loading-screen">
            <div className="loading-eye">
              <EyeIcon size={48} color="#0EA5E9" />
            </div>
            <p className="loading-text">준비 중...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <DeviceViewport />
      <div className="app">
        {/* Floating particles */}
        <div className="particles-bg">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className={`particle ${i % 3 === 0 ? 'large' : ''}`}
              style={{
                left: `${(i * 23.7 + 5) % 100}%`,
                top: `${(i * 17.3 + 8) % 100}%`,
                '--delay': `${(i * 1.2) % 6}s`,
                '--duration': `${4 + (i * 1.1) % 5}s`,
                '--max-opacity': `${0.08 + (i * 0.04) % 0.15}`,
              } as React.CSSProperties}
            />
          ))}
        </div>

        {screen === 'home' && (
          <HomeScreen
            onStartTest={handleStartTest}
            onOpenProfile={handleOpenProfile}
            records={records}
          />
        )}

        {screen === 'test' && (
          <TestScreen
            mode={currentMode}
            onComplete={handleTestComplete}
            onBack={handleTestBack}
          />
        )}

        {screen === 'result' && lastResult && (
          <ResultScreen
            result={lastResult}
            onRetry={handleRetry}
            onOtherMode={handleOtherMode}
            onProfile={handleOpenProfile}
          />
        )}

        {screen === 'profile' && (
          <ProfileScreen
            records={records}
            onBack={handleProfileBack}
            onStartTest={handleStartTest}
          />
        )}
      </div>
    </>
  );
};

export default App;
