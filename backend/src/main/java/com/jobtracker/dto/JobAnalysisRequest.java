package com.jobtracker.dto;

import lombok.Data;
import java.util.List;

@Data
public class JobAnalysisRequest {
    private String title;
    private String company;
    private String description;
    private List<String> userSkills;
}
