import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Billing from './pages/Billing';
import Procurement from './pages/Procurement';
import RFI from './pages/RFI';
import Resources from './pages/Resources';
import Analytics from './pages/Analytics';
import ProjectForm from './components/projects/ProjectForm';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Navigate to="/dashboard" replace />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="projects/new" element={<ProjectForm />} />
                    <Route path="projects/:id" element={<ProjectForm />} />
                    <Route path="billing" element={<Billing />} />
                    <Route path="procurement" element={<Procurement />} />
                    <Route path="rfi" element={<RFI />} />
                    <Route path="resources" element={<Resources />} />
                    <Route path="analytics" element={<Analytics />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;