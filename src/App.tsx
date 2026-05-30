import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { I18nProvider } from './i18n';
import { Sidebar, Route } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Projects } from './pages/Projects';
import { CreateProject } from './pages/CreateProject';
import { MapGis } from './pages/MapGis';
import { Wizard } from './components/wizard/Wizard';
import { Documents } from './pages/Documents';
import { Settings } from './pages/Settings';
import { DecisionPage } from './pages/DecisionPage';
import { CompsPage, UnderwritingPage, NoProject } from './pages/StandalonePages';

const NEEDS_PROJECT: Route[] = ['map', 'wizard', 'cityvisit', 'comps', 'underwriting', 'documents', 'decision'];

function Shell() {
  const { activeId, projects, setActiveId } = useApp();
  const [route, setRoute] = useState<Route>('dashboard');

  const go = (r: Route, id?: string) => {
    if (id) setActiveId(id);
    setRoute(r);
  };

  const project = projects.find((p) => p.id === activeId);
  const needsProject = NEEDS_PROJECT.includes(route) && !project;

  const render = () => {
    if (needsProject) return <NoProject go={(r) => setRoute(r)} />;
    switch (route) {
      case 'dashboard': return <Dashboard go={go} />;
      case 'projects': return <Projects go={go} />;
      case 'create': return <CreateProject go={go} />;
      case 'map': return <MapGis />;
      case 'wizard': return <Wizard go={go} />;
      case 'cityvisit': return <Wizard go={go} initialStep={10} />;
      case 'comps': return <CompsPage />;
      case 'underwriting': return <UnderwritingPage />;
      case 'documents': return <Documents />;
      case 'decision': return <DecisionPage />;
      case 'settings': return <Settings />;
      default: return <Dashboard go={go} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar route={route} setRoute={(r) => setRoute(r)} />
      <main className="flex-1 overflow-y-auto px-6 py-6 lg:px-10">
        <div className="mx-auto max-w-6xl">{render()}</div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppProvider>
        <Shell />
      </AppProvider>
    </I18nProvider>
  );
}
