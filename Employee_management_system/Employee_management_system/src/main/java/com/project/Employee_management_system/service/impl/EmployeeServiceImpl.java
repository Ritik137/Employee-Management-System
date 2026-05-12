package com.project.Employee_management_system.service.impl;

import java.util.List;

import com.project.Employee_management_system.dto.EmployeeDto;
import com.project.Employee_management_system.entity.Employee;
import com.project.Employee_management_system.exception.ResourceNotFoundException;
import com.project.Employee_management_system.mapper.EmployeeMapper;
import com.project.Employee_management_system.repository.EmployeeRepository;
import com.project.Employee_management_system.service.EmployeeService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {
    private EmployeeRepository employeeRepository;

    @Override
    public EmployeeDto createEmployee(EmployeeDto employeeDto) {

        Employee employee = EmployeeMapper.mapToEmployee(employeeDto);
        Employee savedEmployee = employeeRepository.save(employee);
        return EmployeeMapper.mapToEmployeeDto(savedEmployee);
    }

    @Override
    public EmployeeDto getEmployeeById(Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee is not exists with given id :" + employeeId));
        return EmployeeMapper.mapToEmployeeDto(employee);
    }

    @Override
    public List<EmployeeDto> getAllEmployees() {
        List<Employee> employee = employeeRepository.findAll();
        return employee.stream().map((Employee) -> EmployeeMapper.mapToEmployeeDto(Employee))
                .collect(Collectors.toList());

    }

//    @Override
//    public EmployeeDto updateEmployee(Long employeeId, EmployeeDto employeeDto) {
//      employeeRepository.findById(employeeId).orElseThrow(
//              ()-> new ResourceNotFoundException("Employee is not exists with given id:"+ employeeId)
//      );
//
//        employeeDto.setFirstName(updateEmployee.getFirstName());
//        employeeDto.setLastName(updateEmployee.getLastName());employee.setEmail(updateEmployee.)
//        employeeDto.setEmail(updateEmployee.getEmail());
//
//        Employee updatedEmployeeObj = employeeRepository.save(employee);
//        return EmployeeMapper.mapToEmployeeDto(updatedEmployeeObj);
//    }

    @Override
    public EmployeeDto updateEmployee(
            Long employeeId,
            EmployeeDto employeeDto
    ) {

        // Get employee from database by id
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee is not exists with given id: " + employeeId));

        // Update employee details
        employee.setFirstName(employeeDto.getFirstName());
        employee.setLastName(employeeDto.getLastName());
        employee.setEmail(employeeDto.getEmail());
        // Save updated employee in database
        Employee updatedEmployee = employeeRepository.save(employee);

        // Convert entity to DTO and return
        return EmployeeMapper.mapToEmployeeDto(updatedEmployee);
    }

    @Override
    public void deleteEmployee(Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee is not exists with given id: " + employeeId));

        employeeRepository.deleteById(employeeId);
    }

}
