package com.college.sms.controller;

import com.college.sms.dto.StudentRequestDTO;
import com.college.sms.dto.StudentUpdateDTO;
import com.college.sms.model.Student;
import com.college.sms.service.StudentService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private final StudentService studentService = new StudentService();

    @PostMapping("/register")
    public Student registerStudent(@RequestBody StudentRequestDTO dto) {

        if (dto.getStudentName() == null ||
            dto.getEmail() == null ||
            dto.getContactNumber() == null ||
            dto.getBranch() == null) {
            throw new RuntimeException("All fields are mandatory");
        }

        if (!dto.getEmail().contains("@")) {
            throw new RuntimeException("Invalid email");
        }

        if (dto.getContactNumber().length() != 10) {
            throw new RuntimeException("Phone must be 10 digits");
        }

        return studentService.registerStudent(dto);
    }
    
    @GetMapping("/get/{rollNumber}")
    public Student getStudentByRoll(@PathVariable String rollNumber) {
        return studentService.getStudentByRoll(rollNumber);
    }

    
    @PutMapping("/update")
    public Student updateStudent(@RequestBody StudentUpdateDTO dto) {

        if (dto.getRollNumber() == null ||
            dto.getEmail() == null ||
            dto.getContactNumber() == null ||
            dto.getBranch() == null) {
            throw new RuntimeException("All fields are mandatory");
        }

        if (!dto.getEmail().contains("@")) {
            throw new RuntimeException("Invalid email");
        }

        if (dto.getContactNumber().length() != 10) {
            throw new RuntimeException("Phone must be 10 digits");
        }

        return studentService.updateStudent(dto);
    }
}
