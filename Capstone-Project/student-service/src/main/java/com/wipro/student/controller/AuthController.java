package com.wipro.student.controller;

import com.wipro.student.dto.LoginRequest;
import com.wipro.student.dto.LoginResponse;
import com.wipro.student.dto.NewUserRequest;
import com.wipro.student.exception.BadRequestException;
import com.wipro.student.exception.DuplicateResourceException;
import com.wipro.student.model.AppUser;
import com.wipro.student.repository.AppUserRepository;
import com.wipro.student.service.JwtService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

/** Login (public) and user management (ADMIN only). */
@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AppUserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthController(AppUserRepository users, PasswordEncoder encoder, JwtService jwt) {
        this.users = users;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    /** POST /auth/login  {"username":"admin","password":"admin123"}  ->  a JWT */
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        AppUser user = users.findByUsername(request.username()).orElse(null);
        // the same answer for "unknown user" and "wrong password", so nobody can find out which usernames exist
        if (user == null || !encoder.matches(request.password(), user.getPasswordHash())) {
            Map<String, Object> body = new LinkedHashMap<>();
            body.put("timestamp", Instant.now().toString());
            body.put("status", 401);
            body.put("error", "Unauthorized");
            body.put("message", "Invalid username or password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(body);
        }
        return ResponseEntity.ok(new LoginResponse(jwt.issue(user), "Bearer", jwt.expirySeconds(),
                user.getUsername(), user.getRole(), user.getStudentId()));
    }

    /** GET /auth/me  -> who am I (read from the token) */
    @GetMapping("/me")
    public Map<String, Object> me(@AuthenticationPrincipal Jwt token) {
        Map<String, Object> me = new LinkedHashMap<>();
        me.put("username", token.getSubject());
        me.put("role", token.getClaimAsString("role"));
        me.put("studentId", token.getClaim("studentId"));
        me.put("expiresAt", token.getExpiresAt());
        return me;
    }

    /** POST /auth/users  (ADMIN) -> create a login for a faculty member, an admin or a student */
    @PostMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> createUser(@Valid @RequestBody NewUserRequest request) {
        if (users.existsByUsername(request.username())) {
            throw new DuplicateResourceException("Username '" + request.username() + "' is already taken");
        }
        if ("STUDENT".equals(request.role()) && request.studentId() == null) {
            throw new BadRequestException("A STUDENT login needs the studentId it belongs to");
        }
        AppUser saved = users.save(new AppUser(request.username(), encoder.encode(request.password()), request.role(),
                "STUDENT".equals(request.role()) ? request.studentId() : null));
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("id", saved.getId());
        body.put("username", saved.getUsername());
        body.put("role", saved.getRole());
        body.put("studentId", saved.getStudentId());
        return ResponseEntity.status(HttpStatus.CREATED).body(body);
    }
}
