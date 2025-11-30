package com.constructai.service;

import com.constructai.dto.request.CreateProjectRequest;
import com.constructai.dto.response.ProjectResponse;
import java.util.List;

public interface ProjectService {
    ProjectResponse createProject(CreateProjectRequest request);
    ProjectResponse getProjectById(Long id);
    List getAllProjects();
    ProjectResponse updateProject(Long id, CreateProjectRequest request);
    void deleteProject(Long id);
    List getProjectsByStatus(String status);
}