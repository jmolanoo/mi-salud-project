package mi_salud.backend.services;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;
import mi_salud.backend.models.Constants;
import mi_salud.backend.models.DocumentModel;
import mi_salud.backend.models.UserModel;
import mi_salud.backend.repositories.DocumentRepository;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.tomcat.util.http.fileupload.IOUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class DocumentService {

    @Autowired
    private DocumentRepository documentRepository;

    @Autowired
    private UserService userService;

    @Value("${storage.base-path}")
    private String basePath;

    public void uploadFile(MultipartFile file, Constants.DocumentType documentType, Long patientId) throws IOException {
        if (!file.isEmpty()) {
            String originalName = file.getOriginalFilename();
            String uniqueFileName = System.currentTimeMillis() + "-" + originalName;
            String relativePath = "documents/" + uniqueFileName;

            Path absolutePath = Paths.get(basePath, "documents", uniqueFileName);
            Files.createDirectories(absolutePath.getParent());
            Files.write(absolutePath, file.getBytes());

            UserModel uploader = userService.getSessionUser();
            UserModel patient = userService.getUserById(patientId);

            DocumentModel document = new DocumentModel();
            document.setName(originalName);
            document.setPath(relativePath);
            document.setType(documentType);
            document.setUploadBy(uploader);
            document.setPatient(patient);

            documentRepository.save(document);
        }
    }

    public Page<DocumentModel> getDocumentsForCurrentUser(int page, int size, UserModel user) {
        return documentRepository.findByPatient(user,
            PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "uploadDate")));
    }

    public Optional<DocumentModel> getDocumentById(Long id) {
        return documentRepository.findById(id);
    }

    public void downloadDocument(Long id, HttpServletResponse response) throws IOException {
        DocumentModel document = getDocumentById(id)
            .orElseThrow(() -> new FileNotFoundException("Documento no encontrado"));

        Path absolutePath = Paths.get(basePath, document.getPath());
        File file = absolutePath.toFile();

        if (file.exists()) {
            response.setContentType("application/pdf");
            response.setHeader("Content-Disposition", "inline; filename=\"" + document.getName() + "\"");

            try (InputStream inputStream = new FileInputStream(file)) {
                IOUtils.copy(inputStream, response.getOutputStream());
                response.flushBuffer();
            }
        } else {
            throw new FileNotFoundException("Archivo no encontrado en: " + absolutePath);
        }
    }

    public Page<DocumentModel> getDocumentsForCurrentUserByType(String documentType, int page, int size) {
        UserModel user = userService.getSessionUser();
        Constants.DocumentType type = Constants.DocumentType.valueOf(documentType);
        return documentRepository.findByPatientAndType(user, type, PageRequest.of(page, size));
    }

    public Page<DocumentModel> getDocumentsFiltered(UserModel user, String documentType, int page, int size) {
        if (documentType == null || documentType.isEmpty()) {
            return getDocumentsForCurrentUser(page, size, user);
        }
        Constants.DocumentType type = Constants.DocumentType.valueOf(documentType);
        return documentRepository.findByPatientAndType(user, type, PageRequest.of(page, size));
    }

    public List<DocumentModel> getAllDocumentsForUser(UserModel user) {
        return documentRepository.findByPatient(
            user, Sort.by(Sort.Direction.DESC, "uploadDate"));
    }

    public List<DocumentModel> getAllDocumentsForUserByType(UserModel user, String documentType) {
        Constants.DocumentType type = Constants.DocumentType.valueOf(documentType);
        return documentRepository.findByPatientAndType(
            user, type, Sort.by(Sort.Direction.DESC, "uploadDate"));
    }
}