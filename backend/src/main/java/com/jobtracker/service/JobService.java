package com.jobtracker.service;

import com.jobtracker.dto.JobAnalysisRequest;
import com.jobtracker.model.Job;
import com.jobtracker.repository.JobRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository jobRepository;
    private final GroqService groqService;

    // ─── Analyze + Save Job ───────────────────────────────────────────────────
    public Job analyzeAndSave(JobAnalysisRequest request) {
        // Call Groq LLM for analysis
        Map<String, Object> analysis = groqService.analyzeJob(
            request.getDescription(),
            request.getUserSkills()
        );

        // Build and save Job entity
        Job job = Job.builder()
            .title(request.getTitle())
            .company(request.getCompany())
            .description(request.getDescription())
            .requiredSkills((List<String>) analysis.get("requiredSkills"))
            .matchedSkills((List<String>) analysis.get("matchedSkills"))
            .missingSkills((List<String>) analysis.get("missingSkills"))
            .matchScore((Integer) analysis.get("matchScore"))
            .aiSummary((String) analysis.get("aiSummary"))
            .status(Job.JobStatus.SAVED)
            .build();

        return jobRepository.save(job);
    }

    // ─── Get All Jobs ─────────────────────────────────────────────────────────
    public List<Job> getAllJobs() {
        return jobRepository.findAllByOrderByCreatedAtDesc();
    }

    // ─── Get Job by ID ────────────────────────────────────────────────────────
    public Job getJobById(Long id) {
        return jobRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Job not found with id: " + id));
    }

    // ─── Update Status ────────────────────────────────────────────────────────
    public Job updateStatus(Long id, String status) {
        Job job = getJobById(id);
        job.setStatus(Job.JobStatus.valueOf(status.toUpperCase()));
        return jobRepository.save(job);
    }

    // ─── Generate Cover Letter ────────────────────────────────────────────────
    public String generateCoverLetter(Long jobId, String applicantName,
                                       String tone, List<String> userSkills) {
        Job job = getJobById(jobId);
        String coverLetter = groqService.generateCoverLetter(
            job.getTitle(),
            job.getCompany(),
            job.getDescription(),
            userSkills,
            applicantName,
            tone
        );
        job.setCoverLetter(coverLetter);
        jobRepository.save(job);
        return coverLetter;
    }

    // ─── Delete Job ───────────────────────────────────────────────────────────
    public void deleteJob(Long id) {
        jobRepository.deleteById(id);
    }

    // ─── Stats for Dashboard ──────────────────────────────────────────────────
    public Map<String, Object> getDashboardStats() {
        long total = jobRepository.count();
        long applied = jobRepository.countByStatus(Job.JobStatus.APPLIED);
        long interviewing = jobRepository.countByStatus(Job.JobStatus.INTERVIEWING);
        long offered = jobRepository.countByStatus(Job.JobStatus.OFFERED);
        double avgScore = jobRepository.findAll()
            .stream()
            .mapToInt(j -> j.getMatchScore() != null ? j.getMatchScore() : 0)
            .average().orElse(0);

        return Map.of(
            "total", total,
            "applied", applied,
            "interviewing", interviewing,
            "offered", offered,
            "averageMatchScore", Math.round(avgScore)
        );
    }
}
