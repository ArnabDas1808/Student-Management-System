package com.college.sms.service;

import com.college.sms.model.marks.*;
import com.college.sms.util.SubjectRegistry;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class MarksService {

    // SECTION LEVEL
    private static final Map<String, SectionData> sectionMap = new HashMap<>();

    public List<String> getSubjects(String branch, int semester) {
        return SubjectRegistry.getSubjects(branch, semester);
    }

    public StudentProfile uploadMarks(
            String roll,
            String branch,
            int semester,
            Map<String, Double> marks
    ) {

        SectionData section = sectionMap.computeIfAbsent(
                branch, SectionData::new
        );

        StudentProfile student = section.getOrCreateStudent(roll);
        SemesterData semData = student.getOrCreateSemester(semester);

        marks.forEach((subject, mark) -> {
            semData.addSubject(subject);
            semData.addMark(subject, mark);
        });

        return student;
    }
}
