import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter } from 'lucide-react';
import { projectAPI } from '../services/api';
import ProjectCard from '../components/dashboard/ProjectCard';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';
import ProjectForm from '../components/projects/ProjectForm';

export default function Projects() {
    const navigate = useNavigate();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All Status');
    const [showCreateModal, setShowCreateModal] = useState(false);

    // Fetch projects only once on mount
    useEffect(() => {
        let isMounted = true;

        const fetchProjects = async () => {
            try {
                setLoading(true);
                const response = await projectAPI.getAll();

                if (isMounted) {
                    setProjects(response.data);
                    setError(null);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message || 'Failed to fetch projects');
                    console.error('Error fetching projects:', err);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchProjects();

        // Cleanup function
        return () => {
            isMounted = false;
        };
    }, []); // Empty dependency array - run only once

    const handleCreateProject = () => {
        setShowCreateModal(true);
    };

    const handleProjectCreated = (newProject) => {
        setProjects([newProject, ...projects]);
        setShowCreateModal(false);
    };

    // Filter projects based on search and status
    const filteredProjects = projects.filter((project) => {
        const matchesSearch = project.projectName
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            project.projectCode.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = filterStatus === 'All Status' ||
            project.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading projects...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-center">
                    <p className="text-red-600">Error: {error}</p>
                    <Button onClick={() => window.location.reload()} className="mt-4">
                        Retry
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
                    <p className="text-gray-600 mt-1">Manage all your construction projects</p>
                </div>
                <Button
                    onClick={handleCreateProject}
                    className="bg-orange-500 hover:bg-orange-600 text-white"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    New Project
                </Button>
            </div>

            {/* Search and Filter */}
            <div className="flex gap-4">
                <div className="flex-1">
                    <Input
                        icon={Search}
                        placeholder="Search projects..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="w-48">
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                        <option>All Status</option>
                        <option>PLANNING</option>
                        <option>IN_PROGRESS</option>
                        <option>ON_HOLD</option>
                        <option>COMPLETED</option>
                        <option>CANCELLED</option>
                    </select>
                </div>
            </div>

            {/* Projects Grid */}
            {filteredProjects.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500">No projects found</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            )}

            {/* Create Project Modal */}
            <Modal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                title="Create New Project"
                size="large"
            >
                <ProjectForm
                    onSuccess={handleProjectCreated}
                    onCancel={() => setShowCreateModal(false)}
                />
            </Modal>
        </div>
    );
}