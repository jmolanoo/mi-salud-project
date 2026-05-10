package mi_salud.backend.repositories;

import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import mi_salud.backend.models.Constants;
import mi_salud.backend.models.OrderModel;
import mi_salud.backend.models.UserModel;

public interface OrderRepository extends JpaRepository<OrderModel, Long> {

    List<OrderModel> findByPatient(UserModel user, Sort sort);

    List<OrderModel> findByPatientAndStatus(UserModel user, Constants.OrderStatus status, Sort sort);

    List<OrderModel> findByPatientAndOrderTypeAndStatus(UserModel user, Constants.OrderType type, Constants.OrderStatus status, Sort sort);

    List<OrderModel> findByStatus(Constants.OrderStatus status, Sort sort);

}