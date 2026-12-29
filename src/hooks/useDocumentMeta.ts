import { useEffect } from 'react';

interface MetaOptions {
  title: string;
  description?: string;
}

export function useDocumentMeta({ title, description }: MetaOptions) {
  useEffect(() => {
    document.title = title;
    if (description) {
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute('content', description);
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('og:title', title);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', description);
    }
  }, [title, description]);
}
