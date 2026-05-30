import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from 'react';
import { CityLinks, CompanyInfo, Project } from '../types';
import { seedCityLinks, seedProjects, seedCompany } from '../data/mockData';

const PROJECTS_KEY = 'lddp.projects.v1';
const LINKS_KEY = 'lddp.links.v1';
const COMPANY_KEY = 'landsr.company.v1';

interface AppState {
  projects: Project[];
  links: CityLinks[];
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  addProject: (p: Project) => void;
  updateProject: (id: string, updater: (p: Project) => Project) => void;
  deleteProject: (id: string) => void;
  addLink: (l: CityLinks) => void;
  updateLink: (id: string, updater: (l: CityLinks) => CityLinks) => void;
  company: CompanyInfo;
  setCompany: (updater: (c: CompanyInfo) => CompanyInfo) => void;
  resetData: () => void;
}

const Ctx = createContext<AppState | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(() =>
    load(PROJECTS_KEY, seedProjects())
  );
  const [links, setLinks] = useState<CityLinks[]>(() => load(LINKS_KEY, seedCityLinks()));
  const [company, setCompanyState] = useState<CompanyInfo>(() => load(COMPANY_KEY, seedCompany()));
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(LINKS_KEY, JSON.stringify(links));
  }, [links]);

  useEffect(() => {
    localStorage.setItem(COMPANY_KEY, JSON.stringify(company));
  }, [company]);

  const value = useMemo<AppState>(
    () => ({
      projects,
      links,
      activeId,
      setActiveId,
      addProject: (p) => setProjects((prev) => [p, ...prev]),
      updateProject: (id, updater) =>
        setProjects((prev) => prev.map((p) => (p.id === id ? updater(p) : p))),
      deleteProject: (id) => setProjects((prev) => prev.filter((p) => p.id !== id)),
      addLink: (l) => setLinks((prev) => [...prev, l]),
      updateLink: (id, updater) =>
        setLinks((prev) => prev.map((l) => (l.id === id ? updater(l) : l))),
      company,
      setCompany: (updater) => setCompanyState((prev) => updater(prev)),
      resetData: () => {
        setProjects(seedProjects());
        setLinks(seedCityLinks());
      },
    }),
    [projects, links, company, activeId]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
