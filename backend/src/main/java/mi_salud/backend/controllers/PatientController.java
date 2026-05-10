package mi_salud.backend.controllers;

import mi_salud.backend.dto.AppointmentDTO;
import mi_salud.backend.dto.DocumentDTO;
import mi_salud.backend.dto.OrderDTO;
import mi_salud.backend.models.Constants;
import mi_salud.backend.models.UserModel;
import mi_salud.backend.services.AppointmentService;
import mi_salud.backend.services.DocumentService;
import mi_salud.backend.services.OrderService;
import mi_salud.backend.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/patient")
public class PatientController {

    @Autowired private AppointmentService appointmentService;
    @Autowired private OrderService orderService;
    @Autowired private UserService userService;
    @Autowired private DocumentService documentService;

    @GetMapping("/appointments")
    public ResponseEntity<?> appointments() {
        UserModel user = userService.getSessionUser();
        return ResponseEntity.ok(Map.of(
            "scheduled", appointmentService.getScheduledAppointmentsByPatient(user)
                    .stream().map(AppointmentDTO::from).collect(Collectors.toList()),
            "finished", appointmentService.getFinishedAppointmentsByPatient(user)
                    .stream().map(AppointmentDTO::from).collect(Collectors.toList())
        ));
    }

    @PostMapping("/appointments/schedule")
    public ResponseEntity<?> scheduleAppointment(@RequestBody Map<String, String> body) {
        Constants.MedicalSpecialty type = Constants.MedicalSpecialty.valueOf(body.get("appointmentType"));
        return ResponseEntity.ok(appointmentService.handleScheduleAppointment(type));
    }

    @PostMapping("/appointments/confirm-order")
    public ResponseEntity<?> confirmOrder(@RequestBody Map<String, Object> body) {
        Long orderId = Long.valueOf(body.get("orderId").toString());
        Constants.MedicalSpecialty type = Constants.MedicalSpecialty.valueOf(body.get("appointmentType").toString());
        return ResponseEntity.ok(appointmentService.handleConfirmAppointmentOrder(orderId, type));
    }

    @PostMapping("/appointments/confirm-schedule")
    public ResponseEntity<?> confirmSchedule(@RequestBody Map<String, Object> body,
                                              jakarta.servlet.http.HttpSession session) {
        Long appointmentId = Long.valueOf(body.get("appointmentId").toString());
        Long orderId = body.get("orderId") != null ? Long.valueOf(body.get("orderId").toString()) : null;
        appointmentService.confirmAndScheduleAppointment(appointmentId, orderId);
        return ResponseEntity.ok(Map.of("message", "Cita agendada correctamente"));
    }

    @PostMapping("/appointments/cancel")
    public ResponseEntity<?> cancelAppointment(@RequestBody Map<String, Object> body) {
        Long appointmentId = Long.valueOf(body.get("appointmentId").toString());
        appointmentService.cancelAppointmentAndHandleOrder(appointmentId);
        return ResponseEntity.ok(Map.of("message", "Cita cancelada"));
    }

    @GetMapping("/authorizations")
    public ResponseEntity<?> authorizations() {
        UserModel user = userService.getSessionUser();
        return ResponseEntity.ok(Map.of(
            "authorized", orderService.getAuthorizedOrders(user).stream().map(OrderDTO::from).collect(Collectors.toList()),
            "pending",    orderService.getPendingOrders(user).stream().map(OrderDTO::from).collect(Collectors.toList()),
            "requesting", orderService.getRequestingOrders(user).stream().map(OrderDTO::from).collect(Collectors.toList()),
            "completed",  orderService.getCompletedOrders(user).stream().map(OrderDTO::from).collect(Collectors.toList())
        ));
    }

    @PostMapping("/authorizations/request-authorization")
    public ResponseEntity<?> requestAuthorization(@RequestBody Map<String, Object> body) {
        Long orderId = Long.valueOf(body.get("orderId").toString());
        orderService.markOrderAsPending(orderService.getOrderById(orderId));
        return ResponseEntity.ok(Map.of("message", "Autorización solicitada"));
    }

    @GetMapping("/results")
    public ResponseEntity<?> results(@RequestParam(defaultValue = "0") int page,
                                      @RequestParam(required = false) String documentType) {
        UserModel user = userService.getSessionUser();
        Page<?> docs = documentService.getDocumentsFiltered(user, documentType, page, 9);
        return ResponseEntity.ok(Map.of(
            "documents",   docs.getContent().stream()
                              .map(d -> DocumentDTO.from((mi_salud.backend.models.DocumentModel) d))
                              .collect(Collectors.toList()),
            "currentPage", docs.getNumber(),
            "totalPages",  docs.getTotalPages()
        ));
    }

    @GetMapping("/history")
    public ResponseEntity<?> history(@RequestParam(defaultValue = "0") int page) {
        UserModel user = userService.getSessionUser();
        Page<mi_salud.backend.models.DocumentModel> docs = documentService.getDocumentsForCurrentUser(page, 3, user);
        return ResponseEntity.ok(Map.of(
            "appointments", appointmentService.getFinishedAppointmentsByPatient(user)
                    .stream().map(AppointmentDTO::from).collect(Collectors.toList()),
            "orders",       orderService.getCompletedOrders(user).stream().map(OrderDTO::from).collect(Collectors.toList()),
            "documents",    docs.getContent().stream().map(DocumentDTO::from).collect(Collectors.toList())
        ));
    }

    @GetMapping("/medicines")
    public ResponseEntity<?> medicines() {
        UserModel user = userService.getSessionUser();
        return ResponseEntity.ok(Map.of(
            "authorized",  orderService.getOrdersByTypeAndPatientAndAuthorized(Constants.OrderType.MEDICATION, user)
                              .stream().map(OrderDTO::from).collect(Collectors.toList()),
            "inDelivery",  orderService.getOrdersByTypeAndPatientAndInDelivery(Constants.OrderType.MEDICATION, user)
                              .stream().map(OrderDTO::from).collect(Collectors.toList()),
            "completed",   orderService.getOrdersByTypeAndPatientAndCompleted(Constants.OrderType.MEDICATION, user)
                              .stream().map(OrderDTO::from).collect(Collectors.toList())
        ));
    }

    @PostMapping("/medicines/request")
    public ResponseEntity<?> requestMedicine(@RequestBody Map<String, Object> body) {
        Long orderId = Long.valueOf(body.get("orderId").toString());
        orderService.markOrderAsInDelivery(orderId);
        return ResponseEntity.ok(Map.of("message", "Solicitud enviada"));
    }
}