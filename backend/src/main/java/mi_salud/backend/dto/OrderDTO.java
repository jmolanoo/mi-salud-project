package mi_salud.backend.dto;

import mi_salud.backend.models.OrderModel;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class OrderDTO {
    private Long id;
    private String orderType;
    private String status;
    private String description;
    private String doctorFullName;
    private String patientFullName;
    private String authorizedByFullName;
    private LocalDateTime createdAt;
    private LocalDateTime authorizedAt;

    public static OrderDTO from(OrderModel o) {
        OrderDTO dto = new OrderDTO();
        dto.setId(o.getId());
        dto.setOrderType(o.getOrderType() != null ? o.getOrderType().name() : null);
        dto.setStatus(o.getStatus() != null ? o.getStatus().name() : null);
        dto.setDescription(o.getDescription());
        dto.setCreatedAt(o.getCreatedAt());
        dto.setAuthorizedAt(o.getAuthorizedAt());
        if (o.getDoctor() != null)
            dto.setDoctorFullName(o.getDoctor().getFirstName() + " " + o.getDoctor().getLastName());
        if (o.getPatient() != null)
            dto.setPatientFullName(o.getPatient().getFirstName() + " " + o.getPatient().getLastName());
        if (o.getAuthorizedBy() != null)
            dto.setAuthorizedByFullName(o.getAuthorizedBy().getFirstName() + " " + o.getAuthorizedBy().getLastName());
        return dto;
    }
}