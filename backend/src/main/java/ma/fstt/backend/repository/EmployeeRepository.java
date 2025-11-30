package ma.fstt.backend.repository;

import ma.fstt.backend.entity.Employee;
import ma.fstt.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    Optional<Employee> findByEmail(String email);

    // une méthode pour chercher par email
    boolean existsByEmail(String email);

    List<Employee> findByCreatedBy(User createdBy);


}