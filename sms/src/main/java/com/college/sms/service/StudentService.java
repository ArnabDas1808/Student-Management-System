package com.college.sms.service;

import com.college.sms.dto.StudentRequestDTO;
import com.college.sms.dto.StudentUpdateDTO;
import com.college.sms.model.Student;
import com.college.sms.repository.StudentRepository;

public class StudentService {

    public Student registerStudent(StudentRequestDTO dto) {

        Student student = new Student();

        student.setStudentName(dto.getStudentName());
        student.setBranch(dto.getBranch());
        student.setEmail(dto.getEmail());
        student.setContactNumber(dto.getContactNumber());
        student.setAdmissionYear(dto.getAdmissionYear());

        String roll = RollNumberService.generateRoll(
                dto.getBranch(),
                dto.getAdmissionYear()
        );

        student.setRollNumber(roll);

        StudentRepository.save(student);

        return student;
    }
    
    public Student getStudentByRoll(String rollNumber) {
        Student student = StudentRepository.findByRoll(rollNumber);

        if (student == null) {
            throw new RuntimeException("Student not found with roll number: " + rollNumber);
        }

        return student;
    }
    
    public Student updateStudent(StudentUpdateDTO dto) {

        Student existing = StudentRepository.findByRoll(dto.getRollNumber());

        if (existing == null) {
            throw new RuntimeException("Student not found");
        }

        boolean branchChanged = !existing.getBranch().equals(dto.getBranch());

        // Always update editable fields
        existing.setEmail(dto.getEmail());
        existing.setContactNumber(dto.getContactNumber());

        if (branchChanged) {
            // Remove old record
            StudentRepository.remove(existing);

            // Generate new roll
            String newRoll = RollNumberService.generateRoll(
                    dto.getBranch(),
                    existing.getAdmissionYear()
            );

            existing.setBranch(dto.getBranch());
            existing.setRollNumber(newRoll);

            // Save again as new student
            StudentRepository.save(existing);
        }

        return existing;
    }
}
