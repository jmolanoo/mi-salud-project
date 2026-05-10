package mi_salud.backend.controllers;

import mi_salud.backend.dto.*;
import mi_salud.backend.models.Constants;
import mi_salud.backend.models.UserModel;
import mi_salud.backend.services.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/support-staff")
public class SupportStaffController {

    @Autowired private UserService userService;
    @Autowired private AppointmentService appointmentService;
    @Autowired private DocumentService documentService;
    @Autowired private OrderService orderService;

    @GetMapping("/patients")
    public ResponseEntity<?> patients(@RequestParam(required = false) String documentNumber) {
        if (documentNumber != null && !documentNumber.isEmpty()) {
            return ResponseEntity.ok(
                userService.getUsersByRolAndDocumentNumber("ROLE_PATIENT", documentNumber)
                        .stream().map(UserDTO::from).collect(Collectors.toList())
            );
        }
        return ResponseEntity.ok(
            userService.getAllUsersByRol("ROLE_PATIENT")
                    .stream().map(UserDTO::from).collect(Collectors.toList())
        );
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<?> patientInformation(@PathVariable Long patientId) {
        UserModel patient = userService.getUserById(patientId);
        var docs = documentService.getDocumentsForCurrentUser(0, 3, patient);
        return ResponseEntity.ok(Map.of(
            "patient",       UserDTO.from(patient),
            "pendingOrders", orderService.getPendingOrdersByPatientId(patientId)
                                .stream().map(OrderDTO::from).collect(Collectors.toList()),
            "appointments",  appointmentService.getFinishedAppointmentsByPatient(patient)
                                .stream().map(AppointmentDTO::from).collect(Collectors.toList()),
            "orders",        orderService.getCompletedOrders(patient)
                                .stream().map(OrderDTO::from).collect(Collectors.toList()),
            "documents",     docs.getContent().stream().map(DocumentDTO::from).collect(Collectors.toList())
        ));
    }

    @PutMapping("/patient/{patientId}")
    public ResponseEntity<?> updatePatient(@PathVariable Long patientId,
                                            @RequestBody Map<String, String> body) {
        UserModel updated = UserModel.builder()
                .id(patientId)
                .email(body.get("email"))
                .phoneNumber(body.get("phoneNumber"))
                .address(body.get("address"))
                .department(body.get("department"))
                .city(body.get("city"))
                .build();
        userService.updateUser(updated);
        return ResponseEntity.ok(UserDTO.from(userService.getUserById(patientId)));
    }

    @GetMapping("/authorizations")
    public ResponseEntity<?> authorizations() {
        return ResponseEntity.ok(
            orderService.getAllOrdersByStatus(Constants.OrderStatus.PENDING)
                    .stream().map(OrderDTO::from).collect(Collectors.toList())
        );
    }

    @PostMapping("/authorize-order")
    public ResponseEntity<?> authorizeOrder(@RequestBody Map<String, Object> body) {
        Long orderId = Long.valueOf(body.get("orderId").toString());
        orderService.authorizeOrder(orderId);
        return ResponseEntity.ok(Map.of("message", "Orden autorizada"));
    }
}