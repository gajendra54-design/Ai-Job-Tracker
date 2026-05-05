package com.jobtracker.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class GroqService {

    @Value("${groq.api.key}")
    private String apiKey;

    @Value("${groq.api.url}")
    private String apiUrl;

    @Value("${groq.model}")
    private String model;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    // ─── MAIN: Analyze job description and extract skills ───────────────────
    public Map<String, Object> analyzeJob(String jobDescription, List<String> userSkills) {
        String prompt = buildJobAnalysisPrompt(jobDescription, userSkills);
        String rawResponse = callGroqAPI(prompt);

        try {
            // Parse the JSON response from LLM
            String jsonPart = extractJSON(rawResponse);
            return objectMapper.readValue(jsonPart, Map.class);
        } catch (Exception e) {
            log.error("Failed to parse Groq response: {}", e.getMessage());
            return getFallbackAnalysis(jobDescription, userSkills);
        }
    }

    // ─── Generate cover letter ───────────────────────────────────────────────
    public String generateCoverLetter(String jobTitle, String company,
                                       String jobDescription, List<String> userSkills,
                                       String applicantName, String tone) {
        String prompt = buildCoverLetterPrompt(jobTitle, company, jobDescription,
                                               userSkills, applicantName, tone);
        return callGroqAPI(prompt);
    }

    // ─── Call Groq REST API ──────────────────────────────────────────────────
    private String callGroqAPI(String userMessage) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("model", model);
        requestBody.put("max_tokens", 1500);
        requestBody.put("temperature", 0.3); // lower = more consistent output

        List<Map<String, String>> messages = new ArrayList<>();
        messages.add(Map.of(
            "role", "system",
            "content", "You are an expert AI career coach and job analyst. Always respond with valid JSON when asked."
        ));
        messages.add(Map.of("role", "user", "content", userMessage));
        requestBody.put("messages", messages);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(apiUrl, entity, String.class);
            JsonNode root = objectMapper.readTree(response.getBody());
            return root.path("choices").get(0).path("message").path("content").asText();
        } catch (Exception e) {
            log.error("Groq API call failed: {}", e.getMessage());
            throw new RuntimeException("AI service unavailable. Please try again.");
        }
    }

    // ─── Prompt: Job Analysis ────────────────────────────────────────────────
    private String buildJobAnalysisPrompt(String jobDescription, List<String> userSkills) {
        return """
            Analyze this job description and compare it to the user's skills.
            
            JOB DESCRIPTION:
            %s
            
            USER'S CURRENT SKILLS:
            %s
            
            Respond ONLY with a valid JSON object (no markdown, no explanation):
            {
              "requiredSkills": ["skill1", "skill2", ...],
              "matchedSkills": ["skills the user has that match"],
              "missingSkills": ["skills the user lacks"],
              "matchScore": <integer 0-100>,
              "difficulty": "Entry|Mid|Senior",
              "aiSummary": "2-sentence plain English summary of this role",
              "studyRecommendations": ["resource1 for missing skill", "resource2", ...]
            }
            """.formatted(jobDescription, String.join(", ", userSkills));
    }

    // ─── Prompt: Cover Letter ────────────────────────────────────────────────
    private String buildCoverLetterPrompt(String jobTitle, String company,
                                           String description, List<String> skills,
                                           String name, String tone) {
        return """
            Write a %s cover letter for %s applying to the %s role at %s.
            
            Job Description: %s
            Applicant's Skills: %s
            
            Write a complete, ready-to-send cover letter. 3 paragraphs. No placeholders.
            """.formatted(tone, name, jobTitle, company,
                          description, String.join(", ", skills));
    }

    // ─── Helpers ─────────────────────────────────────────────────────────────
    private String extractJSON(String text) {
        int start = text.indexOf('{');
        int end = text.lastIndexOf('}') + 1;
        if (start == -1 || end == 0) return "{}";
        return text.substring(start, end);
    }

    private Map<String, Object> getFallbackAnalysis(String desc, List<String> userSkills) {
        Map<String, Object> fallback = new HashMap<>();
        fallback.put("requiredSkills", List.of("Unable to extract - check API key"));
        fallback.put("matchedSkills", userSkills);
        fallback.put("missingSkills", List.of());
        fallback.put("matchScore", 50);
        fallback.put("difficulty", "Mid");
        fallback.put("aiSummary", "AI analysis temporarily unavailable.");
        fallback.put("studyRecommendations", List.of());
        return fallback;
    }
}
