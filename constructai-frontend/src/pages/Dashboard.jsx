import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderKanban, Receipt, FileText, TrendingUp, Plus } from 'lucide-react';
import KPICard from '../components/dashboard/KPICard';
import ProjectCard from '../components/dashboard/ProjectCard';
import Button from '../components/common/Button';
import { projectAPI } from '../services/api';
import useStore from '../store/useStore';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    const { projects, setProjects, setLoading } = useStore();
    const [stats, setStats] = useState({
        activeProjects: 0,
        totalBudget: 0,
        pendingInvoices: 0,
        openRFIs: 0,
    });

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const response = await projectAPI.getAll();
            const projectsData = response.data;
            setProjects(projectsData);

            // Calculate stats
            const active = projectsData.filter(p => p.status === 'ACTIVE').length;
            const totalBudget = projectsData.reduce((sum, p) => sum + (p.budget || 0), 0);

            setStats({
                activeProjects: active,
                totalBudget,
                pendingInvoices: 12, // TODO: Get from billing API
                openRFIs: 8, // TODO: Get from RFI API
            });
        } catch (error) {
            console.error('Error fetching projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleProjectClick = (project) => {
        navigate(`/projects/${project.id}`);
    };

    return (
        <div className="space-y-6">
            {/* hero Section */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-construction-blue-900 to-construction-blue-500 rounded-lg p-8 text-white relative overflow-hidden"
            >
                <div className="relative z-10">
                    <h1 className="text-4xl font-bold mb-2">Welcome back, John! 👋</h1>
                    <p className="text-construction-blue-100 mb-6">
                        You have {stats.activeProjects} active projects and {stats.pendingInvoices} pending invoices
                    </p>
                    <Button
                        variant="primary"
                        icon={Plus}
                        onClick={() => navigate('/projects/new')}
                    >
                        Create New Project
                    </Button>
                </div>

                {/* Decorative elements */}
                <div className="absolute right-0 top-0 w-64 h-64 bg-construction-orange-500 opacity-20 rounded-full blur-3xl" />
                <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-construction-orange-500 opacity-10 rounded-full blur-3xl" />
            </motion.div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    title="Active Projects"
                    value={stats.activeProjects}
                    icon={FolderKanban}
                    color="blue"
                    trend={12}
                />
                <KPICard
                    title="Total Budget"
                    value={`LKR${(stats.totalBudget / 1000000).toFixed(1)}M`}
                    icon={TrendingUp}
                    color="orange"
                    trend={8}
                />
                <KPICard
                    title="Pending Invoices"
                    value={stats.pendingInvoices}
                    icon={Receipt}
                    color="green"
                    trend={-5}
                />
                <KPICard
                    title="Open RFIs"
                    value={stats.openRFIs}
                    icon={FileText}
                    color="red"
                    trend={3}
                />
            </div>

            {/* Recent Projects */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Recent Projects</h2>
                    <Button variant="outline" onClick={() => navigate('/projects')}>
                        View All
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.slice(0, 6).map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ProjectCard
                                project={project}
                                onClick={() => handleProjectClick(project)}
                            />
                        </motion.div>
                    ))}
                </div>

                {projects.length === 0 && (
                    <div className="text-center py-12">
                        <FolderKanban size={64} className="mx-auto text-gray-400 mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects yet</h3>
                        <p className="text-gray-500 mb-6">Get started by creating your first project</p>
                        <Button icon={Plus} onClick={() => navigate('/projects/new')}>
                            Create Project
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;