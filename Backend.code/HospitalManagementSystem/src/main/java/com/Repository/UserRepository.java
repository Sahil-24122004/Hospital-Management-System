package com.Repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.hospital.entity.User;

public interface UserRepository extends JpaRepository<User, Integer> {

    User findByUsernameAndPassword(String username, String password);

    boolean existsByUsername(String username);
    User findByUsername(String username);
}
