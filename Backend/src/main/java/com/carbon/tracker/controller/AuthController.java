package com.carbon.tracker.controller;

import com.carbon.tracker.dto.AuthResponse;
import com.carbon.tracker.dto.LoginRequest;
import com.carbon.tracker.dto.SignupRequest;
import com.carbon.tracker.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")  // Allow frontend from any domain (you can restrict later)
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    /**
     * ✅ Sign up endpoint
     * Method: POST
     * URL: http://localhost:8080/api/auth/signup
     */
    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> signup(@RequestBody SignupRequest request) {
        AuthResponse response = authService.signup(request);
        return ResponseEntity.ok(response);
    }

    /**
     * ✅ Login endpoint
     * Method: POST
     * URL: http://localhost:8080/api/auth/login
     */
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    /**
     * 🧪 Optional: Simple GET endpoint for quick testing
     * Method: GET
     * URL: http://localhost:8080/api/auth/test
     */
    @GetMapping("/test")
    public ResponseEntity<String> testApi() {
        return ResponseEntity.ok("✅ Auth API is working fine!");
    }

    /**
     * 🛑 Optional: Handle unsupported HTTP methods more gracefully
     * This avoids ugly default errors when someone hits GET on signup/login.
     */
    @RequestMapping(value = {"/signup", "/login"}, method = RequestMethod.GET)
    public ResponseEntity<String> handleWrongMethod() {
        return ResponseEntity
                .status(HttpStatus.METHOD_NOT_ALLOWED)
                .body("❌ This endpoint only supports POST method. Please use POST instead of GET.");
    }
}
