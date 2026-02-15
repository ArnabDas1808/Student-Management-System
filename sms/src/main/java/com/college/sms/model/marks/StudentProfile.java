package com.college.sms.model.marks;

import java.util.HashMap;
import java.util.Map;

public class StudentProfile {

    private String rollNumber;
    private Map<Integer, SemesterData> semesterDataMap = new HashMap<>();

    public StudentProfile(String rollNumber) {
        this.rollNumber = rollNumber;
    }

    public String getRollNumber() {
        return rollNumber;
    }

    public Map<Integer, SemesterData> getSemesterDataMap() {
        return semesterDataMap;
    }

    public SemesterData getOrCreateSemester(int semester) {
        return semesterDataMap.computeIfAbsent(semester, sem -> {
            SemesterData sd = new SemesterData();
            sd.setSemester(semester);
            return sd;
        });
    }

    public double getTotalMarks() {
        return semesterDataMap.values()
                .stream()
                .mapToDouble(SemesterData::getSemesterTotal)
                .sum();
    }
}
