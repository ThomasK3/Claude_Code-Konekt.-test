import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ToastContainer } from './components/ui/ToastContainer';
import { ConfettiEffect } from './components/ui/ConfettiEffect';

// Layouts
import { OrganizerLayout } from './layouts/OrganizerLayout';
import { AttendeeLayout } from './layouts/AttendeeLayout';

// Pages
import { RoleSelect } from './pages/RoleSelect';
import { Operations } from './pages/organizer/Operations';
import { Analytics } from './pages/organizer/Analytics';
import { Attendees } from './pages/organizer/Attendees';
import { OrgSettings } from './pages/organizer/OrgSettings';
import { MyTicket } from './pages/attendee/MyTicket';
import { Program } from './pages/attendee/Program';
import { Network } from './pages/attendee/Network';
import { Explore } from './pages/attendee/Explore';

function AppRoutes() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        {/* Role Selection */}
        <Route path="/" element={<RoleSelect />} />

        {/* Organizer Zone */}
        <Route path="/org" element={<OrganizerLayout />}>
          <Route index element={<Operations />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="attendees" element={<Attendees />} />
          <Route path="settings" element={<OrgSettings />} />
        </Route>

        {/* Attendee Zone */}
        <Route path="/app" element={<AttendeeLayout />}>
          <Route index element={<MyTicket />} />
          <Route path="program" element={<Program />} />
          <Route path="network" element={<Network />} />
          <Route path="explore" element={<Explore />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <ToastContainer />
      <ConfettiEffect />
    </BrowserRouter>
  );
}
