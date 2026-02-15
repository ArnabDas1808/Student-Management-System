package com.college.sms.controller;

import com.college.sms.model.marks.StudentProfile;
import com.college.sms.service.MarksService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/marks")
@CrossOrigin(origins = "http://localhost:5173")
public class MarksController {

    private final MarksService marksService = new MarksService();

    @GetMapping("/subjects")
    public List<String> getSubjects(
            @RequestParam String branch,
            @RequestParam int semester
    ) {
        return marksService.getSubjects(branch, semester);
    }

    @PostMapping("/upload")
    public StudentProfile uploadMarks(
            @RequestParam String roll,
            @RequestParam String branch,
            @RequestParam int semester,
            @RequestBody Map<String, Double> marks
    ) {
        return marksService.uploadMarks(roll, branch, semester, marks);
    }
}
