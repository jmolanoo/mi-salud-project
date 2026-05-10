package mi_salud.backend.dto;

import mi_salud.backend.models.AppointmentModel;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class AppointmentDTO {
    private Long id;
    private LocalDate date;
    private LocalTime time;
    private String place;
    private String status;
    private String doctorFullName;
    private String doctorSpecialty;
    private String patientFullName;

    public static AppointmentDTO from(AppointmentModel a) {
        AppointmentDTO dto = new AppointmentDTO();
        dto.setId(a.getId());
        dto.setDate(a.getDate());
        dto.setTime(a.getTime());
        dto.setPlace(a.getPlace() != null ? a.getPlace().name() : null);
        dto.setStatus(a.getStatus() != null ? a.getStatus().name() : null);
        if (a.getDoctor() != null) {
            dto.setDoctorFullName(a.getDoctor().getFirstName() + " " + a.getDoctor().getLastName());
            dto.setDoctorSpecialty(a.getDoctor().getMedicalSpecialty() != null
                    ? a.getDoctor().getMedicalSpecialty().name() : null);
        }
        if (a.getPatient() != null) {
            dto.setPatientFullName(a.getPatient().getFirstName() + " " + a.getPatient().getLastName());
        }
        return dto;
    }
}