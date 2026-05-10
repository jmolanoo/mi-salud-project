package mi_salud.backend.dto;

import mi_salud.backend.models.DocumentModel;
import lombok.Data;
import java.util.Date;

@Data
public class DocumentDTO {
    private Long id;
    private String name;
    private String type;
    private Date uploadDate;
    private String uploadByFullName;
    private String downloadUrl;

    public static DocumentDTO from(DocumentModel d) {
        DocumentDTO dto = new DocumentDTO();
        dto.setId(d.getId());
        dto.setName(d.getName());
        dto.setType(d.getType() != null ? d.getType().name() : null);
        dto.setUploadDate(d.getUploadDate());
        dto.setDownloadUrl("/api/common/download/" + d.getId());
        if (d.getUploadBy() != null)
            dto.setUploadByFullName(
                d.getUploadBy().getFirstName() + " " + d.getUploadBy().getLastName());
        return dto;
    }
}