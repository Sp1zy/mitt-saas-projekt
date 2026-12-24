import { Routes, Route, Navigate } from 'react-router';
import { StudioPage } from './pages/StudioPage.jsx';
import { WorkPage } from './pages/WorkPage.jsx';
import { RentFunnelPage } from './pages/RentFunnelPage.jsx';
import { TermsPage } from './pages/TermsPage.jsx';
import { PrivacyPage } from './pages/PrivacyPage.jsx';
import { ContentPage } from './pages/ContentPage.jsx';


export default function App() {
    return (
        <Routes>
            <Route path="/" element={<StudioPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/content" element={<ContentPage />} />
            <Route path="/rent" element={<RentFunnelPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
