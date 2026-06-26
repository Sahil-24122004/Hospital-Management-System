package com.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.Entity.LoginDTO;
import com.Repository.UserRepository;
import com.hospital.entity.User;


@Service
public class UserService {

    @Autowired
    private UserRepository userRepo;

    // ✅ Register
    public String register(User user) {

        if (userRepo.existsByUsername(user.getUsername())) {
            return "Username already exists";
        }

        userRepo.save(user);
        return "User Registered Successfully";
    }

    // ✅ Login
    public User login(LoginDTO dto) {

        User u = userRepo.findByUsername(dto.getUsername());

        if (u != null && u.getPassword().equals(dto.getPassword())) {
            return u;
        }

        return null;
    }
}