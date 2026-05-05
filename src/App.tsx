import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import UploadZone from './components/UploadZone';
import AnalyzingScreen from './components/AnalyzingScreen';
import ResultsDashboard from './components/ResultsDashboard';
import { AppState, Platform, ContentType, ViralityReport } from './types';
import { generateMockReport } from './mockData';

export default function App() {
  const [appState, setAppState] = useState<AppState>('upload');
  const [platform, setPlatform] = useState<Platform>('TikTok');
  const [contentType, setContentType] = useState<ContentType>('video');
  const [report, setReport] = useState<ViralityReport | null>(null);
  const [_previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleAnalyze = useCallback((
    selectedPlatform: Platform,
    selectedContentType: ContentType,
    file: File | null,
    _caption: string
  ) => {
    setPlatform(selectedPlatform);
    setContentType(selectedContentType);
    if (file && (file.type.startsWith('image/') || file.type.startsWith('video/'))) {
      setPreviewUrl(URL.createObjectURL(file));
    }
    setAppState('analyzing');
  }, []);

  const handleAnalysisComplete = useCallback(() => {
    const generatedReport = generateMockReport(platform, contentType);
    setReport(generatedReport);
    setAppState('results');
  }, [platform, contentType]);

  const handleReset = useCallback(() => {
    setReport(null);
    setPreviewUrl(null);
    setAppState('upload');
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a1a]">
      <AnimatePresence mode="wait">
        {appState === 'upload' && (
          <UploadZone key="upload" onAnalyze={handleAnalyze} />
        )}
        {appState === 'analyzing' && (
          <AnalyzingScreen key="analyzing" onComplete={handleAnalysisComplete} />
        )}
        {appState === 'results' && report && (
          <ResultsDashboard
            key="results"
            report={report}
            platform={platform}
            onReset={handleReset}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
