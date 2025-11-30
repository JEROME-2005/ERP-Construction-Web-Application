package com.constructai.repository;

import com.constructai.entity.BOQ;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BOQRepository extends JpaRepository<BOQ, Long> {
    List<BOQ> findByProjectId(Long projectId);
}