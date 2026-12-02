import { Routes, Route, Navigate } from 'react-router';
import { RentFunnelPage } from './pages/RentFunnelPage.jsx';
import { TermsPage } from './pages/TermsPage.jsx';
import { PrivacyPage } from './pages/PrivacyPage.jsx';


export default function App() {
    return (
        <Routes>
            <Route path="/" element={<RentFunnelPage />} />
            <Route path="/rent" element={<Navigate to="/" replace />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
