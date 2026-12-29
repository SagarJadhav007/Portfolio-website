import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface NotFoundPageProps {
  message?: string;
}

export function NotFoundPage({
  message = 'The requested route does not exist on this node.',
}: NotFoundPageProps) {
  useDocumentMeta({ title: '404 // NOT FOUND | Sagar Jadhav' });

  return (
    <main className="flex min-h-[65vh] items-center justify-center py-20">
      <div className="container-deck max-w-xl">
        <div className="hud-corners border border-border-strong bg-surface p-8 text-center">
          <p className="font-mono text-[11.5px] tracking-[0.14em] text-accent uppercase">
            ERR_CODE :: 404
          </p>
          <h1 className="mt-3 text-[40px] font-bold tracking-[-0.03em] text-fg uppercase sm:text-[52px]">
            Not Found
          </h1>
          <p className="mx-auto mt-3 max-w-[44ch] text-[15px] leading-relaxed text-fg-secondary">
            {message}
          </p>
          <div className="mt-7">
            <Link
              to="/"
              className="metallic-btn inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[12px] font-semibold tracking-wider uppercase"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>cd /home</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
