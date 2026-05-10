package mi_salud.backend.services;

import mi_salud.backend.models.UserModel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class AuthService {

    @Autowired private UserService userService;
    @Autowired private JavaMailSender mailSender;
    @Autowired private PasswordEncoder passwordEncoder;

    private final Map<String, String> verificationCodes = new ConcurrentHashMap<>();

    public Map<String, Object> initiateRegistration(String documentType, String documentNumber) {
        UserModel user = userService.findByDocumentNumberAndDocumentType(documentNumber, documentType);

        if (user == null)
            return Map.of("error", "Documento inválido");

        if (user.isUserActive())
            return Map.of("error", "Usuario ya registrado");

        String code = String.format("%06d", (int)(Math.random() * 1000000));
        user.setVerificationCode(code);
        userService.save(user);

        sendVerificationCode(user.getEmail(), code);

        return Map.of(
            "success", true,
            "maskedEmail", maskEmail(user.getEmail()),
            "documentNumber", documentNumber
        );
    }

    public Map<String, Object> validateCode(String documentNumber, String code) {
        UserModel user = userService.findByDocument(documentNumber);
        if (user == null) return Map.of("error", "Usuario no encontrado");

        if (user.getVerificationCode() != null && user.getVerificationCode().equals(code)) {
            return Map.of("success", true);
        }
        return Map.of("error", "Código inválido");
    }

    public Map<String, Object> createPassword(String documentNumber, String password, String confirmPassword) {
        if (!password.equals(confirmPassword))
            return Map.of("error", "Las contraseñas no coinciden");

        UserModel user = userService.findByDocument(documentNumber);
        if (user == null) return Map.of("error", "Usuario no encontrado");

        user.setPassword(passwordEncoder.encode(password));
        user.setUserActive(true);
        user.setVerificationCode(null);
        userService.save(user);

        return Map.of("success", true, "message", "Cuenta creada exitosamente");
    }

    private void sendVerificationCode(String email, String code) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Código de verificación");
        message.setText("Tu código de verificación es: " + code);
        mailSender.send(message);
    }

    private String maskEmail(String email) {
        int atIndex = email.indexOf("@");
        if (atIndex <= 3) return email;
        String masked = email.substring(3, atIndex).replaceAll(".", "*");
        return email.substring(0, 3) + masked + email.substring(atIndex);
    }
}