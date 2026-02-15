package com.college.sms.repository;

import com.college.sms.model.Student;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.ArrayList;
import java.util.List;

public class StudentRepository {

    private static final Logger log =
            LoggerFactory.getLogger(StudentRepository.class);

    private static final List<Student> students = new ArrayList<>();

    public static void save(Student student) {
        log.info("Saving student with Roll Number: {}", student.getRollNumber());
        students.add(student);
        log.debug("Total students after save: {}", students.size());
    }

    public static List<Student> getAllStudents() {
        log.info("Fetching all students. Total count: {}", students.size());
        return students;
        
    }
    
    public static Student findByRoll(String rollNumber) {
        for (Student s : students) {
            if (s.getRollNumber().equals(rollNumber)) {
                return s;
            }
        }
        return null;
    }

    public static void remove(Student student) {
        students.remove(student);
    }

    public static int countByBranch(String branchCode) {
        log.info("Counting students for branch code: {}", branchCode);

        int count = 0;
        for (Student s : students) {
            if (s.getBranch().equals(branchCode)) {
                count++;
            }
        }

        log.debug("Total students found for branch {}: {}", branchCode, count);
        return count;
    }
}
