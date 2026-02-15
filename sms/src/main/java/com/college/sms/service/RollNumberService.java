package com.college.sms.service;

import com.college.sms.repository.StudentRepository;

public class RollNumberService {

    public static String generateRoll(String branchCode, int admissionYear) {

        String collegeCode = "187";
        String year = String.valueOf(admissionYear).substring(2);

        int count = StudentRepository.countByBranch(branchCode) + 1;
        String sequence = String.format("%03d", count);

        return collegeCode + branchCode + year + sequence;
    }
}
