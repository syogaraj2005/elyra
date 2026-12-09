import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/buttons/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './NotFound.css';

export function NotFound() {
  useDocumentTitle('Page Not Found');

  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <span className="eyebrow">Error 404</span>
        <h1 className="not-found__title">This silhouette is no longer in the archive.</h1>
        <p className="lead">
          The page you requested could not be found. Return to the main studio gallery to explore
          current collections and services.
        </p>
        <Button to="/" size="lg" icon={ArrowLeft}>
          Back to Home
        </Button>
      </div>
    </section>
  );
}
