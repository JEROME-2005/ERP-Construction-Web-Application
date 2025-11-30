import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { projectAPI } from '../../services/api';
import Button from '../common/Button';
import Input from '../common/Input';

export default function ProjectForm({ onSuccess, onCancel, projectId }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const editId = projectId || id;
    const isEditMode = !!editId;

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [formData, setFormData] = useState({
        projectCode: '',
        projectName: '',
        location: '',
        budget: '',
        startDate: '',
        endDate: '',
        clientName: '',
        clientEmail: '',
        clientPhone: '',
        description: '',
        status: 'PLANNING',
    });

    // Fetch project data if editing
    useEffect(() => {
        if (isEditMode) {
            fetchProject();
        }
    }, [editId]);

    const fetchProject = async () => {
        try {
            setLoading(true);
            const response = await projectAPI.getById(editId);
            setFormData(response.data);
        } catch (error) {
            console.error('Error fetching project:', error);
            alert('Failed to load project data');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        // Clear error for this field
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.projectCode.trim()) {
            newErrors.projectCode = 'Project code is required';
        }
        if (!formData.projectName.trim()) {
            newErrors.projectName = 'Project name is required';
        }
        if (!formData.location.trim()) {
            newErrors.location = 'Location is required';
        }
        if (!formData.budget || parseFloat(formData.budget) <= 0) {
            newErrors.budget = 'Budget is required and must be greater than 0';
        }
        if (!formData.startDate) {
            newErrors.startDate = 'Start date is required';
        }
        if (!formData.endDate) {
            newErrors.endDate = 'End date is required';
        }
        if (formData.startDate && formData.endDate) {
            if (new Date(formData.endDate) < new Date(formData.startDate)) {
                newErrors.endDate = 'End date must be after start date';
            }
        }
        if (!formData.clientName.trim()) {
            newErrors.clientName = 'Client name is required';
        }
        if (formData.clientEmail && !/\S+@\S+\.\S+/.test(formData.clientEmail)) {
            newErrors.clientEmail = 'Invalid email format';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            setLoading(true);

            const payload = {
                ...formData,
                budget: parseFloat(formData.budget),
            };

            let response;
            if (isEditMode) {
                response = await projectAPI.update(editId, payload);
            } else {
                response = await projectAPI.create(payload);
            }

            // Success callback
            if (onSuccess) {
                onSuccess(response.data);
            } else {
                navigate('/projects');
            }
        } catch (error) {
            console.error('Error saving project:', error);
            alert(error.response?.data?.message || 'Failed to save project');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        if (onCancel) {
            onCancel();
        } else {
            navigate('/projects');
        }
    };

    if (loading && isEditMode) {
        return (
            <div className="flex items-center justify-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Row 1: Project Code & Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Code
                    </label>
                    <Input
                        name="projectCode"
                        value={formData.projectCode}
                        onChange={handleChange}
                        placeholder="e.g., PROJ-001"
                        error={errors.projectCode}
                    />
                    {errors.projectCode && (
                        <p className="mt-1 text-sm text-red-600">{errors.projectCode}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Name
                    </label>
                    <Input
                        name="projectName"
                        value={formData.projectName}
                        onChange={handleChange}
                        placeholder="e.g., Shopping Mall Construction"
                        error={errors.projectName}
                    />
                    {errors.projectName && (
                        <p className="mt-1 text-sm text-red-600">{errors.projectName}</p>
                    )}
                </div>
            </div>

            {/* Row 2: Location & Budget */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Location
                    </label>
                    <Input
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g., Colombo 4"
                        error={errors.location}
                    />
                    {errors.location && (
                        <p className="mt-1 text-sm text-red-600">{errors.location}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Budget
                    </label>
                    <Input
                        type="number"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        placeholder="e.g., 1500000"
                        error={errors.budget}
                    />
                    {errors.budget && (
                        <p className="mt-1 text-sm text-red-600">{errors.budget}</p>
                    )}
                </div>
            </div>

            {/* Row 3: Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Start Date
                    </label>
                    <Input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        error={errors.startDate}
                    />
                    {errors.startDate && (
                        <p className="mt-1 text-sm text-red-600">{errors.startDate}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        End Date
                    </label>
                    <Input
                        type="date"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                        error={errors.endDate}
                    />
                    {errors.endDate && (
                        <p className="mt-1 text-sm text-red-600">{errors.endDate}</p>
                    )}
                </div>
            </div>

            {/* Row 4: Client Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Client Name
                    </label>
                    <Input
                        name="clientName"
                        value={formData.clientName}
                        onChange={handleChange}
                        placeholder="e.g., ABC Developers"
                        error={errors.clientName}
                    />
                    {errors.clientName && (
                        <p className="mt-1 text-sm text-red-600">{errors.clientName}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Status
                    </label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                        <option value="PLANNING">Planning</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="ON_HOLD">On Hold</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="CANCELLED">Cancelled</option>
                    </select>
                </div>
            </div>

            {/* Row 5: Client Contact */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Client Email
                    </label>
                    <Input
                        type="email"
                        name="clientEmail"
                        value={formData.clientEmail}
                        onChange={handleChange}
                        placeholder="client@example.com"
                        error={errors.clientEmail}
                    />
                    {errors.clientEmail && (
                        <p className="mt-1 text-sm text-red-600">{errors.clientEmail}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Client Phone
                    </label>
                    <Input
                        name="clientPhone"
                        value={formData.clientPhone}
                        onChange={handleChange}
                        placeholder="+94 77 123 4567"
                    />
                </div>
            </div>

            {/* Description */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                </label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="Project description..."
                />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4">
                <Button
                    type="button"
                    onClick={handleCancel}
                    variant="secondary"
                    disabled={loading}
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    disabled={loading}
                    className="bg-orange-500 hover:bg-orange-600 text-white"
                >
                    {loading ? 'Saving...' : isEditMode ? 'Update Project' : 'Create Project'}
                </Button>
            </div>
        </form>
    );
}