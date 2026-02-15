package com.college.sms.model.marks;

import java.util.HashMap;
import java.util.Map;

public class SectionData {

    private String branch;
    private Map<String, StudentProfile> students = new HashMap<>();

    public SectionData(String branch) {
        this.branch = branch;
    }

    public Map<String, StudentProfile> getStudents() {
        return students;
    }

    public StudentProfile getOrCreateStudent(String roll) {
        return students.computeIfAbsent(roll, StudentProfile::new);
    }
}
