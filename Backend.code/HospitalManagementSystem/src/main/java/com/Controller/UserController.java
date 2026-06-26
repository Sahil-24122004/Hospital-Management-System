package com.Controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.Entity.LoginDTO;
import com.Service.UserService;
import com.hospital.entity.User;


@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class UserController {

    @Autowired
    private UserService userService;

    // ✅ Register API
    @PostMapping("/register")
    public String register(@RequestBody User user) {
        return userService.register(user);
    }
    

    // ✅ Login API
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginDTO dto) {

        User u = userService.login(dto);

        if (u == null) {
            return ResponseEntity.status(401).body("Invalid Credentials");
        }

        return ResponseEntity.ok(u);
    }
}