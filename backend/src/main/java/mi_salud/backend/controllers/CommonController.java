package mi_salud.backend.controllers;

import mi_salud.backend.dto.UserDTO;
import mi_salud.backend.models.Constants;
import mi_salud.backend.models.UserModel;
import mi_salud.backend.services.AppointmentService;
import mi_salud.backend.services.DocumentService;
import mi_salud.backend.services.UserService;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/common")
public class CommonController {

    @Autowired private DocumentService documentService;
    @Autowired private UserService userService;
    @Autowired private AppointmentService appointmentService;

    @PostMapping("/upload-document")
    public ResponseEntity<?> uploadDocument(@RequestParam("file") MultipartFile file,
                                             @RequestParam("documentType") Constants.DocumentType documentType,
                                             @RequestParam("patientId") Long patientId) throws IOException {
        documentService.uploadFile(file, documentType, patientId);
        return ResponseEntity.ok(Map.of("message", "Documento subido"));
    }

    @PostMapping("/upload-document-appointment")
    public ResponseEntity<?> uploadDocumentAppointment(@RequestParam("file") MultipartFile file,
                                                        @RequestParam("documentType") Constants.DocumentType documentType,
                                                        @RequestParam("appointmentId") Long appointmentId) throws IOException {
        UserModel patient = appointmentService.getPatientByAppointmentId(appointmentId);
        documentService.uploadFile(file, documentType, patient.getId());
        return ResponseEntity.ok(Map.of("message", "Documento subido"));
    }

    @GetMapping("/download/{id}")
    public void downloadDocument(@PathVariable Long id, HttpServletResponse response) throws IOException {
        documentService.downloadDocument(id, response);
    }

    @GetMapping("/user-profile")
    public ResponseEntity<?> profile() {
        UserModel user = userService.getSessionUser();
        return ResponseEntity.ok(UserDTO.from(user));
    }

    @PostMapping("/upload-profile-picture")
    public ResponseEntity<?> uploadProfilePicture(@RequestParam("profilePicture") MultipartFile file) {
        try {
            UserModel user = userService.getSessionUser();
            userService.updateProfilePicture(user, file);
            return ResponseEntity.ok(Map.of("profilePicturePath", user.getProfilePicturePath()));
        } catch (IOException e) {
            return ResponseEntity.status(500).body(Map.of("error", "Error al subir imagen"));
        }
    }
}