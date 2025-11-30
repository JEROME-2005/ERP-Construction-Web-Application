package com.constructai.repository;

import com.constructai.entity.RFI;
import com.constructai.enums.RFIStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RFIRepository extends JpaRepository<RFI, Long> {
    Optional<RFI> findByRfiNumber(String rfiNumber);
    List<RFI> findByProjectId(Long projectId);
    List<RFI> findByStatus(RFIStatus status);
    List<RFI> findByAssignedToId(Long userId);
}