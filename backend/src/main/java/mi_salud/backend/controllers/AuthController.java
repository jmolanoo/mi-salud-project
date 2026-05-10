package mi_salud.backend.controllers;

import mi_salud.backend.config.JwtUtil;
import mi_salud.backend.dto.LoginRequestDTO;
import mi_salud.backend.dto.LoginResponseDTO;
import mi_salud.backend.models.UserModel;
import mi_salud.backend.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired private UserService userService;
    @Autowired private JwtUtil jwtUtil;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private mi_salud.backend.services.AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDTO request) {
        UserModel user = userService.findByDocumentNumberAndDocumentType(
                request.getDocumentNumber(), request.getDocumentType());

        if (user == null)
            return ResponseEntity.status(401).body(Map.of("error", "Documento inválido"));

        if (!user.isUserActive())
            return ResponseEntity.status(401).body(Map.of("error", "Usuario inactivo"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword()))
            return ResponseEntity.status(401).body(Map.of("error", "Contraseña incorrecta"));

        Set<String> roles = user.getRoles().stream()
                .map(r -> r.getRoleName())
                .collect(Collectors.toSet());

        String token = jwtUtil.generateToken(user.getDocumentNumber(), roles);
        String role = roles.iterator().next();

        return ResponseEntity.ok(new LoginResponseDTO(token, role, user.getFirstName(), user.getLastName()));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        String documentType = body.get("documentType");
        String documentNumber = body.get("documentNumber");
        return ResponseEntity.ok(authService.initiateRegistration(documentType, documentNumber));
    }

    @PostMapping("/validate-code")
    public ResponseEntity<?> validateCode(@RequestBody Map<String, String> body) {
        String code = body.get("code");
        String documentNumber = body.get("documentNumber");
        return ResponseEntity.ok(authService.validateCode(documentNumber, code));
    }

    @PostMapping("/create-password")
    public ResponseEntity<?> createPassword(@RequestBody Map<String, String> body) {
        String documentNumber = body.get("documentNumber");
        String password = body.get("password");
        String confirmPassword = body.get("confirmPassword");
        return ResponseEntity.ok(authService.createPassword(documentNumber, password, confirmPassword));
    }
}