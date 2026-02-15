package com.college.sms.model.marks;

import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

public class SemesterData {

    private int semester;
    private Set<String> selectedSubjects = new HashSet<>();
    private Map<String, Double> subjectMarks = new HashMap<>();

    public int getSemester() {
        return semester;
    }

    public void setSemester(int semester) {
        this.semester = semester;
    }

    public Set<String> getSelectedSubjects() {
        return selectedSubjects;
    }

    public Map<String, Double> getSubjectMarks() {
        return subjectMarks;
    }

    public void addSubject(String subject) {
        selectedSubjects.add(subject);
    }

    public void addMark(String subject, Double mark) {
        subjectMarks.put(subject, mark);
    }

    public double getSemesterTotal() {
        return subjectMarks.values().stream().mapToDouble(Double::doubleValue).sum();
    }
}
