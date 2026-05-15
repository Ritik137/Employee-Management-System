package com.project.Employee_management_system.service;

import com.project.Employee_management_system.dto.EmployeeDto;
import com.project.Employee_management_system.entity.Employee;

import java.util.List;

public interface EmployeeService {
    EmployeeDto createEmployee(EmployeeDto employeeDto);

    EmployeeDto getEmployeeById(Long employeeId);

    List<EmployeeDto> getAllEmployees();

    EmployeeDto updateEmployee(Long employeeId,EmployeeDto employeeDto );

    void deleteEmployee(Long employeeId);
}
