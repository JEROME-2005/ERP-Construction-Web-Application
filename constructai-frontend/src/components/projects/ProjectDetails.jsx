import React, { useState, useEffect } from "react";
import { Edit, Trash2, X } from "lucide-react";
import Modal from "../common/Modal";
import ProjectForm from "./ProjectForm";
import { projectAPI } from "../../services/api";
import { formatCurrency, formatDate, calculateProgress } from "../../utils/helpers";

const ProjectDetails = ({ projectId, onClose, onUpdate, onDelete }) => {
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    useEffect(() => {
        if (projectId) {
            fetchProjectDetails();
        }
    }, [projectId]);

    const fetchProjectDetails = async () => {
        try {
            setLoading(true);
            const response = await projectAPI.getById(projectId);
            setProject(response.data);
        } catch (error) {
            console.error("Error fetching project:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (formData) => {
        try {
            const response = await projectAPI.update(projectId, formData);
            setProject(response.data);
            setIsEditModalOpen(false);
            if (onUpdate) onUpdate(response.data);
        } catch (error) {
            console.error("Error updating project:", error);
            alert("Failed to update project");
        }
    };

    const handleDelete = async () => {
        if (window.confirm("Are you sure you want to delete this project?")) {
            try {
                await projectAPI.delete(projectId);
                if (onDelete) onDelete(projectId);
                onClose();
            } catch (error) {
                console.error("Error deleting project:", error);
                alert("Failed to delete project");
            }
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Loading project details...</div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Project not found</div>
            </div>
        );
    }

    const progress = calculateProgress(project.actualCost || 0, project.budget || 0);

    return (
        <div className="space-y-6">
            {/* header Actions */}
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">{project.projectName}</h2>
                    <p className="text-gray-600">{project.projectCode}</p>
                </div>
                <div className="flex space-x-2">
                    <button
                        onClick={() => setIsEditModalOpen(true)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                        <Edit size={20} />
                    </button>
                    <button
                        onClick={handleDelete}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                        <Trash2 size={20} />
                    </button>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>
            </div>

            {/* Project Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-medium text-gray-500">Location</label>
                        <p className="text-lg text-gray-900">{project.location}</p>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-500">Client Name</label>
                        <p className="text-lg text-gray-900">{project.clientName || 'N/A'}</p>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-500">Status</label>
                        <p className="text-lg">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  project.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                      project.status === 'ON_hOLD' ? 'bg-orange-100 text-orange-800' :
                          project.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' :
                              'bg-red-100 text-red-800'
              }`}>
                {project.status}
              </span>
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-medium text-gray-500">Start Date</label>
                        <p className="text-lg text-gray-900">{formatDate(project.startDate)}</p>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-500">End Date</label>
                        <p className="text-lg text-gray-900">{formatDate(project.endDate)}</p>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-500">Created At</label>
                        <p className="text-lg text-gray-900">{formatDate(project.createdAt)}</p>
                    </div>
                </div>
            </div>

            {/* Budget Information */}
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                <h3 className="text-lg font-bold text-gray-900">Budget Information</h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="text-sm font-medium text-gray-500">Budget</label>
                        <p className="text-2xl font-bold text-blue-900">{formatCurrency(project.budget)}</p>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-500">Actual Cost</label>
                        <p className="text-2xl font-bold text-orange-600">{formatCurrency(project.actualCost || 0)}</p>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-500">Remaining</label>
                        <p className="text-2xl font-bold text-green-600">
                            {formatCurrency((project.budget || 0) - (project.actualCost || 0))}
                        </p>
                    </div>
                </div>

                {/* Progress Bar */}
                <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Budget Utilization</span>
                        <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                            className={`h-3 rounded-full transition-all duration-500 ${
                                progress > 90 ? 'bg-red-500' :
                                    progress > 75 ? 'bg-orange-500' :
                                        'bg-green-500'
                            }`}
                            style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                title="Edit Project"
                size="lg"
            >
                <ProjectForm
                    project={project}
                    onSubmit={handleUpdate}
                    onCancel={() => setIsEditModalOpen(false)}
                />
            </Modal>
        </div>
    );
};

export default ProjectDetails;