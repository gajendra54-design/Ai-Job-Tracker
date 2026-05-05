package com.jobtracker.controller;

import com.jobtracker.dto.JobAnalysisRequest;
import com.jobtracker.model.Job;
import com.jobtracker.service.JobService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class JobController {

    private final JobService jobService;

    // POST /api/jobs/analyze — analyze job description with AI
    @PostMapping("/analyze")
    public ResponseEntity<Job> analyzeJob(@RequestBody JobAnalysisRequest request) {
        Job job = jobService.analyzeAndSave(request);
        return ResponseEntity.ok(job);
    }

    // GET /api/jobs — get all jobs
    @GetMapping
    public ResponseEntity<List<Job>> getAllJobs() {
        return ResponseEntity.ok(jobService.getAllJobs());
    }

    // GET /api/jobs/{id} — get single job
    @GetMapping("/{id}")
    public ResponseEntity<Job> getJob(@PathVariable Long id) {
        return ResponseEntity.ok(jobService.getJobById(id));
    }

    // PATCH /api/jobs/{id}/status — update application status
    @PatchMapping("/{id}/status")
    public ResponseEntity<Job> updateStatus(@PathVariable Long id,
                                             @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(jobService.updateStatus(id, body.get("status")));
    }

    // POST /api/jobs/{id}/cover-letter — generate AI cover letter
    @PostMapping("/{id}/cover-letter")
    public ResponseEntity<Map<String, String>> generateCoverLetter(
            @PathVariable Long id,
            @RequestBody Map<String, Object> body) {
        String coverLetter = jobService.generateCoverLetter(
            id,
            (String) body.get("applicantName"),
            (String) body.getOrDefault("tone", "professional"),
            (List<String>) body.get("userSkills")
        );
        return ResponseEntity.ok(Map.of("coverLetter", coverLetter));
    }

    // DELETE /api/jobs/{id} — delete job
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJob(@PathVariable Long id) {
        jobService.deleteJob(id);
        return ResponseEntity.noContent().build();
    }

    // GET /api/jobs/stats — dashboard stats
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(jobService.getDashboardStats());
    }
}
