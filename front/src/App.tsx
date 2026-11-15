import React, { useState } from 'react';
import { NavLink, Route, Routes, Navigate } from 'react-router-dom';
import {
  Page, Masthead, MastheadMain, MastheadBrand, MastheadContent, MastheadToggle,
  PageSidebar, PageSidebarBody, PageToggleButton, Nav, NavList, NavItem,
  Toolbar, ToolbarContent, ToolbarItem, Switch,
} from '@patternfly/react-core';
import BarsIcon from '@patternfly/react-icons/dist/esm/icons/bars-icon';
import Health from './pages/Health';
import Tickets from './pages/Tickets';
import Agents from './pages/Agents';
import Access from './pages/Access';
import Kb from './pages/Kb';

const links = [
  { to: '/health', label: 'Santé' },
  { to: '/tickets', label: 'Tickets' },
  { to: '/agents', label: 'Agents IA' },
  { to: '/access', label: 'Accès' },
  { to: '/kb', label: 'Base de connaissances' },
];

export default function App() {
  const [dark, setDark] = useState(false);
  const [navOpen, setNavOpen] = useState(true);

  React.useEffect(() => {
    document.documentElement.classList.toggle('pf-v6-theme-dark', dark);
  }, [dark]);

  const header = (
    <Masthead>
      <MastheadToggle>
        <PageToggleButton variant="plain" aria-label="Navigation" isSidebarOpen={navOpen} onSidebarToggle={() => setNavOpen(!navOpen)}>
          <BarsIcon />
        </PageToggleButton>
      </MastheadToggle>
      <MastheadMain>
        <MastheadBrand>Cockpit Box</MastheadBrand>
      </MastheadMain>
      <MastheadContent>
        <Toolbar>
          <ToolbarContent>
            <ToolbarItem align={{ default: 'alignEnd' }}>
              <Switch label="Sombre" isChecked={dark} onChange={(_e, v) => setDark(v)} />
            </ToolbarItem>
          </ToolbarContent>
        </Toolbar>
      </MastheadContent>
    </Masthead>
  );

  const sidebar = (
    <PageSidebar isSidebarOpen={navOpen}>
      <PageSidebarBody>
        <Nav>
          <NavList>
            {links.map((l) => (
              <NavItem key={l.to}>
                <NavLink to={l.to} className={({ isActive }) => (isActive ? 'pf-m-current' : '')}>{l.label}</NavLink>
              </NavItem>
            ))}
          </NavList>
        </Nav>
      </PageSidebarBody>
    </PageSidebar>
  );

  return (
    <Page masthead={header} sidebar={sidebar}>
      <Routes>
        <Route path="/" element={<Navigate to="/health" replace />} />
        <Route path="/health" element={<Health />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/access" element={<Access />} />
        <Route path="/kb" element={<Kb />} />
      </Routes>
    </Page>
  );
}
