package mi_salud.backend.dto;

import lombok.Data;

@Data
public class LoginRequestDTO {
    private String documentType;
    private String documentNumber;
    private String password;
}