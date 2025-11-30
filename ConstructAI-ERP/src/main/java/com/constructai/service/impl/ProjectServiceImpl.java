package com.constructai.service.impl;

import com.constructai.dto.request.CreateProjectRequest;
import com.constructai.dto.response.ProjectResponse;
import com.constructai.entity.Project;
import com.constructai.entity.User;
import com.constructai.enums.ProjectStatus;
import com.constructai.exception.ResourceNotFoundException;
import com.constructai.repository.ProjectRepository;
import com.constructai.repository.UserRepository;
import com.constructai.service.ProjectService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    @Override
    public ProjectResponse createProject(CreateProjectRequest request) {
        log.info("Creating new project: {}", request.getProjectName());

        User projectManager = null;
        if (request.getProjectManagerId() != null) {
            projectManager = userRepository.findById(request.getProjectManagerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Project Manager not found"));
        }

        Project project = Project.builder()
                .projectCode(request.getProjectCode())
                .projectName(request.getProjectName())
                .description(request.getDescription())
                .location(request.getLocation())
                .budget(request.getBudget())
                .actualCost(BigDecimal.ZERO)
                .status(ProjectStatus.ACTIVE)
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .projectManager(projectManager)
                .clientName(request.getClientName())
                .clientEmail(request.getClientEmail())
                .clientPhone(request.getClientPhone())
                .build();

        Project savedProject = projectRepository.save(project);
        log.info("Project created successfully with ID: {}", savedProject.getId());

        return convertToResponse(savedProject);
    }

    @Override
    @Transactional(readOnly = true)
    public ProjectResponse getProjectById(Long id) {
        log.info("Fetching project with ID: {}", id);
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with ID: " + id));
        return convertToResponse(project);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProjectResponse> getAllProjects() {
        log.info("Fetching all projects");
        return projectRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ProjectResponse updateProject(Long id, CreateProjectRequest request) {
        log.info("Updating project with ID: {}", id);

        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with ID: " + id));

        project.setProjectName(request.getProjectName());
        project.setDescription(request.getDescription());
        project.setLocation(request.getLocation());
        project.setBudget(request.getBudget());
        project.setStartDate(request.getStartDate());
        project.setEndDate(request.getEndDate());
        project.setClientName(request.getClientName());
        project.setClientEmail(request.getClientEmail());
        project.setClientPhone(request.getClientPhone());

        if (request.getProjectManagerId() != null) {
            User projectManager = userRepository.findById(request.getProjectManagerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Project Manager not found"));
            project.setProjectManager(projectManager);
        }

        Project updatedProject = projectRepository.save(project);
        log.info("Project updated successfully");

        return convertToResponse(updatedProject);
    }

    @Override
    public void deleteProject(Long id) {
        log.info("Deleting project with ID: {}", id);
        if (!projectRepository.existsById(id)) {
            throw new ResourceNotFoundException("Project not found with ID: " + id);
        }
        projectRepository.deleteById(id);
        log.info("Project deleted successfully");
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProjectResponse> getProjectsByStatus(String status) {
        ProjectStatus projectStatus = ProjectStatus.valueOf(status.toUpperCase());
        return projectRepository.findByStatus(projectStatus).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    private ProjectResponse convertToResponse(Project project) {
        return ProjectResponse.builder()
                .id(project.getId())
                .projectCode(project.getProjectCode())
                .projectName(project.getProjectName())
                .description(project.getDescription())
                .location(project.getLocation())
                .budget(project.getBudget())
                .actualCost(project.getActualCost())
                .status(project.getStatus())
                .startDate(project.getStartDate())
                .endDate(project.getEndDate())
                .projectManagerName(project.getProjectManager() != null ?
                        project.getProjectManager().getFullName() : null)
                .clientName(project.getClientName())
                .createdAt(project.getCreatedAt())
                .updatedAt(project.getUpdatedAt())
                .build();
    }
}