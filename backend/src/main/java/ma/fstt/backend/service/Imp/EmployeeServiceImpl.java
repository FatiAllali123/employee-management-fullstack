package ma.fstt.backend.service.Imp;


import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import ma.fstt.backend.entity.Employee;
import ma.fstt.backend.entity.User;
import ma.fstt.backend.repository.EmployeeRepository;
import ma.fstt.backend.repository.UserRepository;
import ma.fstt.backend.security.JwtService;
import ma.fstt.backend.service.IEmployeeService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
@RequiredArgsConstructor
@Transactional
public class EmployeeServiceImpl implements IEmployeeService {

    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;

    @Override
    public Employee createEmployee(Employee employee) {
        // Vérifier si l'email existe déjà
        if (employeeRepository.existsByEmail(employee.getEmail())) {
            throw new RuntimeException("Un employé avec cet email existe déjà");
        }

        // ✅ Récupérer l'utilisateur connecté
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();

        User currentUser = userRepository.findByUsername(currentUsername)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        // ✅ Associer l'employé au user connecté
        employee.setCreatedBy(currentUser);

        return employeeRepository.save(employee);
    }

    @Override
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }



    @Override
    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employé non trouvé avec l'ID : " + id));
    }

    @Override
    public Employee updateEmployee(Long id, Employee employeeDetails) {
        Employee employee = getEmployeeById(id);

        // Vérifier si le nouvel email existe déjà (sauf si c'est le même)
        if (!employee.getEmail().equals(employeeDetails.getEmail())
                && employeeRepository.existsByEmail(employeeDetails.getEmail())) {
            throw new RuntimeException("Un employé avec cet email existe déjà");
        }

        employee.setFirstName(employeeDetails.getFirstName());
        employee.setLastName(employeeDetails.getLastName());
        employee.setEmail(employeeDetails.getEmail());
        employee.setSalary(employeeDetails.getSalary());

        // ✅ Ne pas modifier le createdBy lors de la mise à jour

        return employeeRepository.save(employee);
    }

    @Override
    public void deleteEmployee(Long id) {
        Employee employee = getEmployeeById(id);
        employeeRepository.delete(employee);
    }

    @Override
    public boolean existsByEmail(String email) {
        return employeeRepository.existsByEmail(email);
    }

    // ✅ NOUVELLE MÉTHODE : Récupérer les employés créés par un user
    public List<Employee> getEmployeesByCreator(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        return employeeRepository.findByCreatedBy(user);
    }
}