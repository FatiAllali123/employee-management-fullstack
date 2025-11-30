package ma.fstt.backend.service;
import ma.fstt.backend.entity.Employee;

import java.util.List;

public interface IEmployeeService {

    // Créer un nouvel employé
    Employee createEmployee(Employee employee);

    // Récupérer tous les employés
    List<Employee> getAllEmployees();

    // Récupérer un employé par ID
    Employee getEmployeeById(Long id);

    // Mettre à jour un employé
    Employee updateEmployee(Long id, Employee employee);

    // Supprimer un employé
    void deleteEmployee(Long id);

    // Vérifier si un email existe déjà
    boolean existsByEmail(String email);
}