package mi_salud.backend.controllers;

import mi_salud.backend.dto.AppointmentDTO;
import mi_salud.backend.dto.DocumentDTO;
import mi_salud.backend.dto.OrderDTO;
import mi_salud.backend.dto.UserDTO;
import mi_salud.backend.models.AppointmentModel;
import mi_salud.backend.models.Constants;
import mi_salud.backend.models.UserModel;
import mi_salud.backend.services.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/medical-staff")
public class MedicalStaffController {

    @Autowired private AppointmentService appointmentService;
    @Autowired private OrderService orderService;
    @Autowired private UserService userService;
    @Autowired private DocumentService documentService;

    @GetMapping("/day-appointments")
    public ResponseEntity<?> dayAppointments() {
        return ResponseEntity.ok(Map.of(
            "scheduled", appointmentService.getAppointmentsByStatusAndDate(Constants.AppointmentStatus.SCHEDULED)
                    .stream().map(AppointmentDTO::from).collect(Collectors.toList()),
            "completedCount", appointmentService.getAppointmentsByStatusAndDate(Constants.AppointmentStatus.FINISHED).size()
        ));
    }

    @GetMapping("/appointment/{id}")
    public ResponseEntity<?> getAppointment(@PathVariable Long id) {
        AppointmentModel appt = appointmentService.getAppointmentById(id);
        Map<String, Object> result = new java.util.HashMap<>();
        result.put("id", appt.getId());
        result.put("date", appt.getDate());
        result.put("time", appt.getTime());
        result.put("place", appt.getPlace() != null ? appt.getPlace().name() : null);
        result.put("status", appt.getStatus() != null ? appt.getStatus().name() : null);
        if (appt.getDoctor() != null) {
            result.put("doctorFullName", appt.getDoctor().getFirstName() + " " + appt.getDoctor().getLastName());
            result.put("doctorSpecialty", appt.getDoctor().getMedicalSpecialty() != null
                    ? appt.getDoctor().getMedicalSpecialty().name() : null);
        }
        if (appt.getPatient() != null) {
            result.put("patientFullName", appt.getPatient().getFirstName() + " " + appt.getPatient().getLastName());
            result.put("patient", UserDTO.from(appt.getPatient()));
        }
        return ResponseEntity.ok(result);
    }

    @PostMapping("/create-order")
    public ResponseEntity<?> createOrder(@RequestBody Map<String, Object> body) {
        Long appointmentId = Long.valueOf(body.get("appointmentId").toString());
        Constants.OrderType orderType = Constants.OrderType.valueOf(body.get("orderType").toString());
        String description = body.get("description").toString();
        orderService.createOrder(appointmentId, orderType, description);
        return ResponseEntity.ok(Map.of("message", "Orden creada"));
    }

    @PostMapping("/finish-appointment")
    public ResponseEntity<?> finishAppointment(@RequestBody Map<String, Object> body) {
        Long appointmentId = Long.valueOf(body.get("appointmentId").toString());
        appointmentService.finishAppointment(appointmentId);
        return ResponseEntity.ok(Map.of("message", "Consulta finalizada"));
    }

    @GetMapping("/all-appointments")
    public ResponseEntity<?> allAppointments() {
        return ResponseEntity.ok(
            appointmentService.getScheduledAppointmentsByDoctorExcludingToday()
                    .stream().map(AppointmentDTO::from).collect(Collectors.toList())
        );
    }

    @GetMapping("/patients")
    public ResponseEntity<?> patients(@RequestParam(required = false) String documentNumber) {
        if (documentNumber != null && !documentNumber.isEmpty()) {
            return ResponseEntity.ok(
                appointmentService.getPatientsByDoctorAndDocumentNumber(documentNumber)
                        .stream().map(UserDTO::from).collect(Collectors.toList())
            );
        }
        return ResponseEntity.ok(
            appointmentService.getPatientsByDoctor()
                    .stream().map(UserDTO::from).collect(Collectors.toList())
        );
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<?> patientInformation(@PathVariable Long patientId) {
        UserModel patient = userService.getUserById(patientId);
        var docs = documentService.getDocumentsForCurrentUser(0, 3, patient);
        return ResponseEntity.ok(Map.of(
            "patient",       UserDTO.from(patient),
            "appointments",  appointmentService.getFinishedAppointmentsByPatient(patient)
                                .stream().map(AppointmentDTO::from).collect(Collectors.toList()),
            "orders",        orderService.getCompletedOrders(patient)
                                .stream().map(OrderDTO::from).collect(Collectors.toList()),
            "documents",     docs.getContent().stream().map(DocumentDTO::from).collect(Collectors.toList())
        ));
    }
}