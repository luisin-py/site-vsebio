import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_CONTENT } from '../data/sebioData';
import { SiteContent } from '../types/sebio';

const LOCAL_CONTENT_KEY = 'vsebio_admin_content_v1';

interface SiteContentContextValue {
  content: SiteContent;
  hasLocalEdits: boolean;
  saveLocalContent: (next: SiteContent) => void;
  resetLocalEdits: () => void;
  resetToFactoryDefault: () => void;
}

const SiteContentContext = createContext<SiteContentContextValue>({
  content: DEFAULT_SITE_CONTENT,
  hasLocalEdits: false,
  saveLocalContent: () => {},
  resetLocalEdits: () => {},
  resetToFactoryDefault: () => {},
});

function mergeContent(base: SiteContent, override: Partial<SiteContent>): SiteContent {
  return {
    eventInfo: { ...base.eventInfo, ...(override.eventInfo ?? {}) },
    editionsTimeline: Array.isArray(override.editionsTimeline)
      ? override.editionsTimeline
      : base.editionsTimeline,
    scheduleItems: Array.isArray(override.scheduleItems)
      ? override.scheduleItems
      : base.scheduleItems,
    registrationTiers: Array.isArray(override.registrationTiers)
      ? override.registrationTiers
      : base.registrationTiers,
    submissionDocuments: Array.isArray(override.submissionDocuments)
      ? override.submissionDocuments
      : base.submissionDocuments,
    proceedingsVolumes: Array.isArray(override.proceedingsVolumes)
      ? override.proceedingsVolumes
      : base.proceedingsVolumes,
    committeeGroups: Array.isArray(override.committeeGroups)
      ? override.committeeGroups
      : base.committeeGroups,
    galleryPhotos: Array.isArray(override.galleryPhotos)
      ? override.galleryPhotos
      : base.galleryPhotos,
  };
}

function readLocalOverrides(): Partial<SiteContent> | null {
  try {
    const raw = localStorage.getItem(LOCAL_CONTENT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<SiteContent>;
  } catch {
    return null;
  }
}

export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [publishedContent, setPublishedContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [localOverrides, setLocalOverrides] = useState<Partial<SiteContent> | null>(() =>
    readLocalOverrides()
  );

  useEffect(() => {
    let active = true;
    fetch(`./content.json?v=${Date.now()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((remote: Partial<SiteContent> | null) => {
        if (active && remote && typeof remote === 'object') {
          setPublishedContent(mergeContent(DEFAULT_SITE_CONTENT, remote));
        }
      })
      .catch(() => {
        // fallback silently to DEFAULT_SITE_CONTENT
      });
    return () => {
      active = false;
    };
  }, []);

  const content = localOverrides
    ? mergeContent(publishedContent, localOverrides)
    : publishedContent;

  const saveLocalContent = (next: SiteContent) => {
    setLocalOverrides(next);
    try {
      localStorage.setItem(LOCAL_CONTENT_KEY, JSON.stringify(next));
    } catch {
      // ignore quota/private-mode errors
    }
  };

  const resetLocalEdits = () => {
    setLocalOverrides(null);
    try {
      localStorage.removeItem(LOCAL_CONTENT_KEY);
    } catch {
      // ignore
    }
  };

  const resetToFactoryDefault = () => {
    setPublishedContent(DEFAULT_SITE_CONTENT);
    setLocalOverrides(null);
    try {
      localStorage.removeItem(LOCAL_CONTENT_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <SiteContentContext.Provider
      value={{
        content,
        hasLocalEdits: localOverrides !== null,
        saveLocalContent,
        resetLocalEdits,
        resetToFactoryDefault,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
};

export function useSiteContent(): SiteContentContextValue {
  return useContext(SiteContentContext);
}
