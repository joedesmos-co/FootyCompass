import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import styles from '../../styles/layout.module.css';

function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1));
      if (element) {
        element.scrollIntoView({ block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname, location.hash]);
  return null;
}

function PageReady() {
  useEffect(() => {
    document.body.dataset.ready = 'true';
    window.__FOOTYCOMPASS_READY__ = true;
    return () => {
      delete document.body.dataset.ready;
      delete window.__FOOTYCOMPASS_READY__;
    };
  }, []);
  return null;
}

function RouteAnnouncer() {
  const location = useLocation();
  const [message, setMessage] = useState('');
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMessage(document.title);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [location.pathname]);
  return (
    <div className="sr-only" aria-live="polite" aria-atomic="true">
      {message}
    </div>
  );
}

export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollManager />
      <PageReady />
      <RouteAnnouncer />
      <SiteHeader />
      <main id="main" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
