import { useCallback, useEffect, useState } from 'react';

export type SectionId =
  | 'eksplorasi'
  | 'perbandingan'
  | 'eksposur'
  | 'fotografi-hp'
  | 'galeri'
  | 'ice-breaking'
  | 'kuis';

const VALID_SECTIONS: SectionId[] = [
  'eksplorasi',
  'perbandingan',
  'eksposur',
  'fotografi-hp',
  'galeri',
  'ice-breaking',
  'kuis'
];

function getSectionFromHash(): SectionId {
  const hash = window.location.hash.replace('#', '') as SectionId;
  return VALID_SECTIONS.includes(hash) ? hash : 'eksplorasi';
}

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<SectionId>(getSectionFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setActiveSection(getSectionFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((section: SectionId) => {
    window.location.hash = section;
    setActiveSection(section);
  }, []);

  return { activeSection, navigateTo };
}
