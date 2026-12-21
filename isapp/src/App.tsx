import { useState } from 'react';
import Header from './components/Header';
import Kanbans from './features/kanbans/Kanbans';
import AppList from './features/applist/AppList';
import AppBrowser from './features/appbrowser/AppBrowser';
import BottomNav, { type NavTabType } from './features/bottomnavigation/BottomNav';
import AppWrapper from './miniapps/AppWrapper';
import MiniAppsView from './features/views/MiniAppsView';
import SettingsView from './features/views/SettingsView';

import useRecent from './hooks/useRecent';
import apps from './apps';

import './App.css';

function App() {
  const [currentTab, setCurrentTab] = useState<NavTabType>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [miniApp, setMiniApp] = useState<null | string>(null);
  const [inappMode, setInappMode] = useState(false);
  const [inappUrl, setInappUrl] = useState('/mindtower/');
  const [currentAppName, setCurrentAppName] = useState('');

  const { addRecentApp } = useRecent();

  const handleAppClick = (app: {
    name: string;
    icon: string;
    uri: string;
    type?: string;
    category?: string;
  }) => {
    if (
      app.type === 'internal' ||
      app.uri === 'multicalculator' ||
      app.uri === 'financecalculator'
    ) {
      setMiniApp(app.uri);
      addRecentApp({
        name: app.name,
        icon: app.icon,
        uri: app.uri,
      });
      return;
    }

    if (app.type === 'external_link') {
      window.open(app.uri, '_blank', 'noopener,noreferrer');
      return;
    }

    openAppByInAppBrowser(app.uri, app.name);
    addRecentApp({
      name: app.name,
      icon: app.icon,
      uri: app.uri,
    });
  };

  const openAppByInAppBrowser = (url: string, name: string = '') => {
    setInappUrl(url);
    setCurrentAppName(name);
    setInappMode(true);
  };

  const closeInAppBrowser = () => setInappMode(false);

  return (
    <>
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {currentTab === 'home' && (
          <>
            {!searchQuery && (
              <Kanbans
                handleAppClick={handleAppClick}
                handleMiniAppClick={setMiniApp}
              />
            )}
            <AppList
              apps={apps}
              handleAppClick={handleAppClick}
              searchQuery={searchQuery}
            />
          </>
        )}

        {currentTab === 'miniapps' && (
          <MiniAppsView onOpenMiniApp={setMiniApp} />
        )}

        {currentTab === 'settings' && <SettingsView />}
      </main>

      {inappMode ? (
        <AppBrowser
          initialUrl={inappUrl}
          appName={currentAppName}
          handleClose={closeInAppBrowser}
        />
      ) : null}

      {miniApp ? (
        <AppWrapper app={miniApp} closeApp={() => setMiniApp(null)} />
      ) : null}

      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
    </>
  );
}

export default App;
