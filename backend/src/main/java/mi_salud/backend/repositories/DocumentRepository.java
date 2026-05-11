package mi_salud.backend.repositories;

import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import mi_salud.backend.models.Constants;
import mi_salud.backend.models.DocumentModel;
import mi_salud.backend.models.UserModel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface DocumentRepository extends JpaRepository<DocumentModel, Long> {

    Page<DocumentModel> findByPatientAndType(UserModel user, Constants.DocumentType type, Pageable pageable);

    Page<DocumentModel> findByPatient(UserModel user, Pageable pageable);

    List<DocumentModel> findByPatient(UserModel user, Sort sort);

    List<DocumentModel> findByPatientAndType(UserModel user, Constants.DocumentType type, Sort sort);
}