package mi_salud.backend.dto;

import mi_salud.backend.models.UserModel;
import lombok.Data;

@Data
public class UserDTO {
    private Long id;
    private String firstName;
    private String lastName;
    private String documentType;
    private String documentNumber;
    private String gender;
    private String phoneNumber;
    private String email;
    private String address;
    private String department;
    private String city;
    private String profilePicturePath;

    public static UserDTO from(UserModel user) {
        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setDocumentType(user.getDocumentType());
        dto.setDocumentNumber(user.getDocumentNumber());
        dto.setGender(user.getGender());
        dto.setPhoneNumber(user.getPhoneNumber());
        dto.setEmail(user.getEmail());
        dto.setAddress(user.getAddress());
        dto.setDepartment(user.getDepartment());
        dto.setCity(user.getCity());
        dto.setProfilePicturePath(user.getProfilePicturePath());
        return dto;
    }
}