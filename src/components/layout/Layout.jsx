import { useEffect, useState } from 'react';
import { recordPassport } from '../../lib/passport.js';
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import AdSenseRouteGuard from './AdSenseRouteGuard.jsx';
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

function PassportTracker() {
  const location = useLocation();
  useEffect(() => {
    const parts = location.pathname.split('/').filter(Boolean);
    let alive = true;
    import('../../lib/layoutIndex.js').then(({ getLayoutClub, getLayoutLeague, hasLayoutPlayer }) => {
      if (!alive) return;
      if (parts[0] === 'players' && parts[1] && hasLayoutPlayer(parts[1])) recordPassport('players', parts[1]);
      if (parts[0] === 'clubs' && parts[1] && getLayoutClub(parts[1])) recordPassport('clubs', parts[1]);
      if (parts[0] === 'leagues' && parts[1] && getLayoutLeague(parts[1])) recordPassport('leagues', parts[1]);
    });
    return () => { alive = false; };
  }, [location.pathname]);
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
      <PassportTracker />
      <AdSenseRouteGuard />
      <SiteHeader />
      <main id="main" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
