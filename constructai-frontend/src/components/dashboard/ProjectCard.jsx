import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, DollarSign, TrendingUp, MapPin } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatCurrency, formatDate, calculateProgress } from '../../utils/helpers';

const ProjectCard = ({ project, onClick }) => {
    const progress = calculateProgress(project.actualCost || 0, project.budget);

    return (
        <Card className="cursor-pointer" onClick={onClick}>
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">
                        {project.projectName}
                    </h3>
                    <p className="text-sm text-gray-500">{project.projectCode}</p>
                </div>
                <Badge status={project.status} />
            </div>

            <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin size={16} className="text-construction-orange-500" />
                    <span>{project.location}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar size={16} className="text-construction-orange-500" />
                    <span>{formatDate(project.startDate)} - {formatDate(project.endDate)}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign size={16} className="text-construction-orange-500" />
                    <span>{formatCurrency(project.budget)}</span>
                </div>
            </div>

            {/* Progress Bar */}
            <div>
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Progress</span>
                    <span className="text-sm font-bold text-construction-orange-500">{progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="bg-gradient-to-r from-construction-orange-500 to-construction-orange-600 h-full rounded-full"
                    />
                </div>
            </div>

            {/* Client Info */}
            {project.clientName && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-500">Client</p>
                    <p className="text-sm font-semibold text-gray-900">{project.clientName}</p>
                </div>
            )}
        </Card>
    );
};

export default ProjectCard;