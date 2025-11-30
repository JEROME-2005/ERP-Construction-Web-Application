package com.constructai.controller;

import com.constructai.dto.request.CreateProjectRequest;
import com.constructai.dto.response.ProjectResponse;
import com.constructai.service.ProjectService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/projects")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class ProjectController {

    private final ProjectService projectService;

    @PostMapping
    public ResponseEntity createProject(
            @Valid @RequestBody CreateProjectRequest request) {
        log.info("REST request to create project: {}", request.getProjectName());
        ProjectResponse response = projectService.createProject(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List> getAllProjects() {
        log.info("REST request to get all projects");
        List projects = projectService.getAllProjects();
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/{id}")
    public ResponseEntity getProjectById(@PathVariable Long id) {
        log.info("REST request to get project with ID: {}", id);
        ProjectResponse response = projectService.getProjectById(id);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity updateProject(
            @PathVariable Long id,
            @Valid @RequestBody CreateProjectRequest request) {
        log.info("REST request to update project with ID: {}", id);
        ProjectResponse response = projectService.updateProject(id, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity deleteProject(@PathVariable Long id) {
        log.info("REST request to delete project with ID: {}", id);
        projectService.deleteProject(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List> getProjectsByStatus(
            @PathVariable String status) {
        log.info("REST request to get projects by status: {}", status);
        List projects = projectService.getProjectsByStatus(status);
        return ResponseEntity.ok(projects);
    }
}