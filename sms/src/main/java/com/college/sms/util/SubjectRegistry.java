package com.college.sms.util;

import java.util.List;
import java.util.Map;

public class SubjectRegistry {

    private static final Map<String, Map<Integer, List<String>>> registry = Map.of(
        "001", Map.of(
            1, List.of("CSE Maths", "CSE Programming"),
            2, List.of("DSA", "OOP")
        ),
        "002", Map.of(
            1, List.of("IT Maths", "IT Basics"),
            2, List.of("DBMS", "Networking")
        ),
        "003", Map.of(
            1, List.of("ECE Maths", "Basic Electronics"),
            2, List.of("Signals", "Circuits")
        )
    );

    public static List<String> getSubjects(String branch, int semester) {
        return registry.get(branch).get(semester);
    }
}
