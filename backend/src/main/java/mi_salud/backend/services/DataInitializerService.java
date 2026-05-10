package mi_salud.backend.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import mi_salud.backend.models.AppointmentModel;
import mi_salud.backend.models.DocumentModel;
import mi_salud.backend.models.RoleModel;
import mi_salud.backend.models.UserModel;
import mi_salud.backend.repositories.AppointmentRepository;
import mi_salud.backend.repositories.DocumentRepository;
import mi_salud.backend.repositories.RoleRepository;
import mi_salud.backend.repositories.UserRepository;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import mi_salud.backend.models.OrderModel;
import mi_salud.backend.repositories.OrderRepository;
import mi_salud.backend.models.Constants;

@Service
public class DataInitializerService {

    @Autowired private RoleRepository roleRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private AppointmentRepository appointmentRepository;
    @Autowired private DocumentRepository documentRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private OrderRepository orderRepository;

    @Transactional
    public void initializeData() {

        if (roleRepository.count() > 0) {
            generateAppointmentsForMedicalStaff();
            return;
        }
        // ───────────────────────────────────────────────────────────────────

        // ROLES
        RoleModel rolePatient = RoleModel.builder()
            .roleName("ROLE_PATIENT")
            .permissions(Set.of(Constants.Permission.READ, Constants.Permission.UPDATE, Constants.Permission.CREATE))
            .build();

        RoleModel roleSupportStaff = RoleModel.builder()
            .roleName("ROLE_SUPPORT_STAFF")
            .permissions(Set.of(Constants.Permission.READ, Constants.Permission.UPDATE, Constants.Permission.CREATE, Constants.Permission.DELETE))
            .build();

        RoleModel roleMedicalStaff = RoleModel.builder()
            .roleName("ROLE_MEDICAL_STAFF")
            .permissions(Set.of(Constants.Permission.READ, Constants.Permission.UPDATE, Constants.Permission.CREATE, Constants.Permission.DELETE))
            .build();

        roleRepository.saveAll(List.of(rolePatient, roleSupportStaff, roleMedicalStaff));

        // USERS
        UserModel user1 = UserModel.builder()
            .firstName("Jairo")
            .lastName("Molano")
            .documentType("cc")
            .documentNumber("0000")
            .gender("Male")
            .phoneNumber("3001234050")
            .email("jairo.molano@example.com")
            .address("Calle 1 # 2-3")
            .department("Huila")
            .city("Neiva")
            .password(passwordEncoder.encode("1234"))
            .userActive(true)
            .roles(Set.of(rolePatient))
            .build();

        UserModel user5 = UserModel.builder()
            .firstName("Maria")
            .lastName("Lopez")
            .documentType("cc")
            .documentNumber("4567890123")
            .gender("Female")
            .phoneNumber("3304567890")
            .email("maria.lopez@example.com")
            .address("Calle 70 # 80-90")
            .department("Santander")
            .city("Bucaramanga")
            .password(passwordEncoder.encode("1234"))
            .userActive(true)
            .roles(Set.of(roleSupportStaff))
            .build();

        UserModel user6 = UserModel.builder()
            .firstName("Jorge")
            .lastName("Ramirez")
            .documentType("cc")
            .documentNumber("5678901234")
            .gender("Male")
            .phoneNumber("3405678901")
            .email("jorge.ramirez@example.com")
            .address("Carrera 20 # 30-40")
            .department("Atlantico")
            .city("Barranquilla")
            .password(passwordEncoder.encode("1234"))
            .userActive(true)
            .roles(Set.of(roleMedicalStaff))
            .medicalSpecialty(Constants.MedicalSpecialty.GENERAL)
            .horaryStart(LocalTime.of(6, 0))
            .horaryEnd(LocalTime.of(18, 0))
            .build();

        UserModel user7 = UserModel.builder()
            .firstName("Laura")
            .lastName("Fernandez")
            .documentType("ti")
            .documentNumber("6789012345")
            .gender("Female")
            .phoneNumber("3506789012")
            .email("jmolanosalgado@gmail.com")
            .address("Avenida 40 # 50-60")
            .department("Bolivar")
            .city("Cartagena")
            .userActive(true)
            .password(passwordEncoder.encode("1234"))
            .roles(Set.of(roleMedicalStaff))
            .medicalSpecialty(Constants.MedicalSpecialty.DENTISTRY)
            .horaryStart(LocalTime.of(6, 0))
            .horaryEnd(LocalTime.of(18, 0))
            .build();

        UserModel user8 = UserModel.builder()
            .firstName("Pedro")
            .lastName("Gonzalez")
            .documentType("cc")
            .documentNumber("7890123456")
            .gender("Male")
            .phoneNumber("3607890123")
            .email("pedro.gonzalez@example.com")
            .address("Calle 80 # 90-100")
            .department("Boyaca")
            .city("Tunja")
            .password(passwordEncoder.encode("1234"))
            .userActive(true)
            .roles(Set.of(roleMedicalStaff))
            .medicalSpecialty(Constants.MedicalSpecialty.LABORATORY)
            .horaryStart(LocalTime.of(6, 0))
            .horaryEnd(LocalTime.of(18, 0))
            .build();

        UserModel user9 = UserModel.builder()
            .firstName("Lucia")
            .lastName("Martinez")
            .documentType("cc")
            .documentNumber("8901234567")
            .gender("Female")
            .phoneNumber("3708901234")
            .email("lucia.martinez@example.com")
            .address("Carrera 50 # 60-70")
            .department("Caldas")
            .city("Manizales")
            .password(passwordEncoder.encode("1234"))
            .userActive(true)
            .roles(Set.of(roleMedicalStaff))
            .medicalSpecialty(Constants.MedicalSpecialty.SPECIALIST)
            .horaryStart(LocalTime.of(6, 0))
            .horaryEnd(LocalTime.of(18, 0))
            .build();

        userRepository.saveAll(List.of(user1, user5, user6, user7, user8, user9));

        UserModel p1  = buildPatient("Sofia",     "Herrera",  "cc", "9100001001", "Female", "3111000001", "Calle 12 # 3-4",       "Huila",          "Neiva",         rolePatient);
        UserModel p2  = buildPatient("Andres",    "Castillo", "cc", "9100001002", "Male",   "3111000002", "Carrera 5 # 10-20",    "Antioquia",      "Medellin",      rolePatient);
        UserModel p3  = buildPatient("Valentina", "Rios",     "cc", "9100001003", "Female", "3111000003", "Avenida 8 # 15-25",    "Cundinamarca",   "Bogota",        rolePatient);
        UserModel p4  = buildPatient("Miguel",    "Torres",   "cc", "9100001004", "Male",   "3111000004", "Calle 45 # 22-11",     "Valle del Cauca","Cali",          rolePatient);
        UserModel p5  = buildPatient("Daniela",   "Vargas",   "cc", "9100001005", "Female", "3111000005", "Carrera 30 # 5-6",     "Santander",      "Bucaramanga",   rolePatient);
        UserModel p6  = buildPatient("Camilo",    "Diaz",     "cc", "9100001006", "Male",   "3111000006", "Calle 7 # 8-9",        "Nariño",         "Pasto",         rolePatient);
        UserModel p7  = buildPatient("Isabella",  "Moreno",   "cc", "9100001007", "Female", "3111000007", "Carrera 18 # 40-50",   "Cordoba",        "Monteria",      rolePatient);
        UserModel p8  = buildPatient("Sebastian", "Gutierrez","cc", "9100001008", "Male",   "3111000008", "Avenida 20 # 11-22",   "Cesar",          "Valledupar",    rolePatient);
        UserModel p9  = buildPatient("Natalia",   "Jimenez",  "cc", "9100001009", "Female", "3111000009", "Calle 33 # 44-55",     "Risaralda",      "Pereira",       rolePatient);
        UserModel p10 = buildPatient("Juan",      "Alvarez",  "cc", "9100001010", "Male",   "3111000010", "Carrera 9 # 12-34",    "Quindio",        "Armenia",       rolePatient);
        UserModel p11 = buildPatient("Alejandra", "Mendez",   "cc", "9100001011", "Female", "3111000011", "Calle 55 # 66-77",     "Meta",           "Villavicencio", rolePatient);
        UserModel p12 = buildPatient("Felipe",    "Parra",    "cc", "9100001012", "Male",   "3111000012", "Avenida 3 # 7-8",      "Tolima",         "Ibague",        rolePatient);
        UserModel p13 = buildPatient("Mariana",   "Salazar",  "cc", "9100001013", "Female", "3111000013", "Calle 19 # 20-21",     "Huila",          "Garzon",        rolePatient);
        UserModel p14 = buildPatient("Ricardo",   "Ospina",   "cc", "9100001014", "Male",   "3111000014", "Carrera 22 # 33-44",   "Bolivar",        "Cartagena",     rolePatient);
        UserModel p15 = buildPatient("Paola",     "Suarez",   "cc", "9100001015", "Female", "3111000015", "Avenida 15 # 25-35",   "Atlantico",      "Barranquilla",  rolePatient);
        UserModel p16 = buildPatient("Diego",     "Reyes",    "cc", "9100001016", "Male",   "3111000016", "Calle 28 # 39-40",     "Boyaca",         "Duitama",       rolePatient);

        userRepository.saveAll(List.of(p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14, p15, p16));

        // DOCUMENTS
        DocumentModel document1 = DocumentModel.builder()
            .name("RESULTADO DE ESPECIALISTA")
            .type(Constants.DocumentType.OTHER)
            .uploadDate(java.sql.Date.valueOf(LocalDate.now()))
            .patient(user1).uploadBy(user6)
            .path("documents/1732168088035-RESULTADO DE ESPECIALISTA.pdf")
            .build();

        DocumentModel document2 = DocumentModel.builder()
            .name("RESULTADO DE LABORATORIO")
            .type(Constants.DocumentType.LABORATORY_RESULT)
            .uploadDate(java.sql.Date.valueOf(LocalDate.now()))
            .patient(user1).uploadBy(user5)
            .path("documents/1732168096134-RESULTADO DE LABORATORIO.pdf")
            .build();

        DocumentModel document3 = DocumentModel.builder()
            .name("RADIOGRAFIA")
            .type(Constants.DocumentType.DIAGNOSTIC_IMAGE)
            .uploadDate(java.sql.Date.valueOf(LocalDate.now()))
            .patient(user1).uploadBy(user7)
            .path("documents/1732168105946-RADIOGRAFIA.pdf")
            .build();

        DocumentModel document4 = DocumentModel.builder()
            .name("RESULTADO DE ESPECIALISTA")
            .type(Constants.DocumentType.OTHER)
            .uploadDate(java.sql.Date.valueOf(LocalDate.now()))
            .patient(user1).uploadBy(user5)
            .path("documents/1732168088035-RESULTADO DE ESPECIALISTA.pdf")
            .build();

        DocumentModel document5 = DocumentModel.builder()
            .name("RESULTADO DE LABORATORIO")
            .type(Constants.DocumentType.LABORATORY_RESULT)
            .uploadDate(java.sql.Date.valueOf(LocalDate.now()))
            .patient(user1).uploadBy(user9)
            .path("documents/1732168096134-RESULTADO DE LABORATORIO.pdf")
            .build();

        DocumentModel document6 = DocumentModel.builder()
            .name("RADIOGRAFIA")
            .type(Constants.DocumentType.DIAGNOSTIC_IMAGE)
            .uploadDate(java.sql.Date.valueOf(LocalDate.now()))
            .patient(user1).uploadBy(user8)
            .path("documents/1732168105946-RADIOGRAFIA.pdf")
            .build();

        DocumentModel document7 = DocumentModel.builder()
            .name("RESULTADO DE ESPECIALISTA")
            .type(Constants.DocumentType.OTHER)
            .uploadDate(java.sql.Date.valueOf(LocalDate.now()))
            .patient(user1).uploadBy(user9)
            .path("documents/1732168088035-RESULTADO DE ESPECIALISTA.pdf")
            .build();

        DocumentModel document8 = DocumentModel.builder()
            .name("RESULTADO DE LABORATORIO")
            .type(Constants.DocumentType.LABORATORY_RESULT)
            .uploadDate(java.sql.Date.valueOf(LocalDate.now()))
            .patient(user1).uploadBy(user6)
            .path("documents/1732168096134-RESULTADO DE LABORATORIO.pdf")
            .build();

        DocumentModel document9 = DocumentModel.builder()
            .name("RADIOGRAFIA")
            .type(Constants.DocumentType.DIAGNOSTIC_IMAGE)
            .uploadDate(java.sql.Date.valueOf(LocalDate.now()))
            .patient(user1).uploadBy(user7)
            .path("documents/1732168105946-RADIOGRAFIA.pdf")
            .build();

        DocumentModel document10 = DocumentModel.builder()
            .name("RESULTADO DE ESPECIALISTA")
            .type(Constants.DocumentType.OTHER)
            .uploadDate(java.sql.Date.valueOf(LocalDate.now()))
            .patient(user1).uploadBy(user8)
            .path("documents/1732168088035-RESULTADO DE ESPECIALISTA.pdf")
            .build();

        documentRepository.saveAll(List.of(document1, document2, document3, document4, document5,
            document6, document7, document8, document9, document10));

        List<DocumentModel> extraDocs = new ArrayList<>();
        String[][] docData = {
            {"RESULTADO DE LABORATORIO HEMATICO",       "LABORATORY_RESULT", "documents/1732168096134-RESULTADO DE LABORATORIO.pdf"},
            {"RADIOGRAFIA DE TORAX",                    "DIAGNOSTIC_IMAGE",  "documents/1732168105946-RADIOGRAFIA.pdf"},
            {"RESULTADO DE ESPECIALISTA CARDIOLOGO",    "OTHER",             "documents/1732168088035-RESULTADO DE ESPECIALISTA.pdf"},
            {"ECOGRAFIA ABDOMINAL",                     "DIAGNOSTIC_IMAGE",  "documents/1732168105946-RADIOGRAFIA.pdf"},
            {"PERFIL LIPIDICO",                         "LABORATORY_RESULT", "documents/1732168096134-RESULTADO DE LABORATORIO.pdf"},
            {"RESULTADO NEUROLOGO",                     "OTHER",             "documents/1732168088035-RESULTADO DE ESPECIALISTA.pdf"},
            {"HEMOGRAMA COMPLETO",                      "LABORATORY_RESULT", "documents/1732168096134-RESULTADO DE LABORATORIO.pdf"},
            {"DENSITOMETRIA OSEA",                      "DIAGNOSTIC_IMAGE",  "documents/1732168105946-RADIOGRAFIA.pdf"},
        };

        UserModel[] newPatients = {p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14, p15, p16};
        UserModel[] uploaders   = {user6, user6, user7, user8, user9, user6, user6, user7};

        for (int i = 0; i < newPatients.length; i++) {
            String[]   d1        = docData[i % docData.length];
            String[]   d2        = docData[(i + 3) % docData.length];
            UserModel  uploader1 = uploaders[i % uploaders.length];
            UserModel  uploader2 = uploaders[(i + 2) % uploaders.length];

            extraDocs.add(DocumentModel.builder()
                .name(d1[0])
                .type(Constants.DocumentType.valueOf(d1[1]))
                .uploadDate(java.sql.Date.valueOf(LocalDate.now().minusDays(i + 1)))
                .patient(newPatients[i]).uploadBy(uploader1)
                .path(d1[2])
                .build());

            extraDocs.add(DocumentModel.builder()
                .name(d2[0])
                .type(Constants.DocumentType.valueOf(d2[1]))
                .uploadDate(java.sql.Date.valueOf(LocalDate.now().minusDays(i + 5)))
                .patient(newPatients[i]).uploadBy(uploader2)
                .path(d2[2])
                .build());

            if (i % 3 == 0) {
                String[] d3 = docData[(i + 5) % docData.length];
                extraDocs.add(DocumentModel.builder()
                    .name(d3[0])
                    .type(Constants.DocumentType.valueOf(d3[1]))
                    .uploadDate(java.sql.Date.valueOf(LocalDate.now().minusDays(i + 10)))
                    .patient(newPatients[i]).uploadBy(user6)
                    .path(d3[2])
                    .build());
            }
        }
        documentRepository.saveAll(extraDocs);

        // ── ORDERS ──────────────────────────────────────────────────────────────
        OrderModel order1 = OrderModel.builder()
            .orderType(Constants.OrderType.MEDICATION)
            .status(Constants.OrderStatus.AUTHORIZED)
            .description("Descontrol glicémico en paciente con diabetes mellitus tipo 2 bajo tratamiento previo. Se ajusta esquema con adición de metformina 500 mg vía oral dos veces al día.")
            .patient(user1).doctor(user6)
            .createdAt(LocalDateTime.now())
            .authorizedBy(user5).authorizedAt(LocalDateTime.now())
            .build();

        OrderModel order2 = OrderModel.builder()
            .orderType(Constants.OrderType.LAB_APPOINTMENT)
            .status(Constants.OrderStatus.AUTHORIZED)
            .description("Dolor abdominal en cuadrante superior derecho con sospecha de colecistitis aguda. Solicitar hemograma completo y perfil hepático con bilirrubinas y transaminasas.")
            .authorizedBy(user5).authorizedAt(LocalDateTime.now())
            .patient(user1).doctor(user6)
            .createdAt(LocalDateTime.now())
            .build();

        OrderModel order3 = OrderModel.builder()
            .orderType(Constants.OrderType.SPECIALIST_APPOINTMENT)
            .status(Constants.OrderStatus.REQUESTING)
            .description("Hipertensión arterial resistente al manejo farmacológico inicial. Se solicita valoración por nefrología para estudio complementario y ajuste terapéutico.")
            .patient(user1).doctor(user6)
            .createdAt(LocalDateTime.now())
            .build();

        OrderModel order4 = OrderModel.builder()
            .orderType(Constants.OrderType.LAB_APPOINTMENT)
            .status(Constants.OrderStatus.PENDING)
            .description("Paciente con hernia inguinal derecha con indicación quirúrgica por laparoscopía. Solicitar exámenes preoperatorios: hemograma, coagulación, grupo sanguíneo y Rh.")
            .patient(user1).doctor(user6)
            .createdAt(LocalDateTime.now())
            .build();

        OrderModel order5 = OrderModel.builder()
            .orderType(Constants.OrderType.LAB_APPOINTMENT)
            .status(Constants.OrderStatus.COMPLETED)
            .description("Cefalea recurrente asociada a episodios de náusea con sospecha de hipertensión intracraneal. Solicitar resonancia magnética cerebral simple.")
            .authorizedBy(user5).authorizedAt(LocalDateTime.now())
            .patient(user1).doctor(user6)
            .createdAt(LocalDateTime.now())
            .build();

        OrderModel order6 = OrderModel.builder()
            .orderType(Constants.OrderType.MEDICATION)
            .status(Constants.OrderStatus.COMPLETED)
            .description("Osteoartritis de rodilla con dolor crónico y limitación funcional. Indicar paracetamol 500 mg cada 8 horas como primera línea, con ibuprofeno 600 mg de rescate.")
            .authorizedBy(user5).authorizedAt(LocalDateTime.now())
            .patient(user1).doctor(user6)
            .createdAt(LocalDateTime.now())
            .build();

        orderRepository.saveAll(List.of(order1, order2, order3, order4, order5, order6));

        List<OrderModel> extraOrders = buildExtraOrders(newPatients, user5, user6);
        orderRepository.saveAll(extraOrders);

        // ── APPOINTMENTS ────────────────────────────────────────────────────────
        AppointmentModel appointment1 = AppointmentModel.builder()
            .date(LocalDate.now()).time(LocalTime.of(8, 0))
            .place(Constants.AppointmentPlace.CLINIC_CENTER)
            .status(Constants.AppointmentStatus.SCHEDULED)
            .doctor(user6).patient(user1)
            .build();

        AppointmentModel appointment2 = AppointmentModel.builder()
            .date(LocalDate.now()).time(LocalTime.of(9, 0))
            .place(Constants.AppointmentPlace.CLINIC_CENTER)
            .status(Constants.AppointmentStatus.SCHEDULED)
            .doctor(user7).patient(user1)
            .build();

        AppointmentModel appointment3 = AppointmentModel.builder()
            .date(LocalDate.of(2024, 11, 25)).time(LocalTime.of(9, 0))
            .place(Constants.AppointmentPlace.CLINIC_CENTER)
            .status(Constants.AppointmentStatus.FINISHED)
            .doctor(user6).patient(user1)
            .build();

        appointmentRepository.saveAll(List.of(appointment1, appointment2, appointment3));

        List<AppointmentModel> extraAppointments = buildExtraAppointments(user6, newPatients);
        appointmentRepository.saveAll(extraAppointments);

        generateAppointmentsForMedicalStaff();
    }

    // ── Helper: build a patient ──────────────────────────────────────────────────
    private UserModel buildPatient(String firstName, String lastName, String docType,
            String docNumber, String gender, String phone, String address,
            String department, String city, RoleModel role) {
        return UserModel.builder()
            .firstName(firstName).lastName(lastName)
            .documentType(docType).documentNumber(docNumber)
            .gender(gender).phoneNumber(phone)
            .email(firstName.toLowerCase() + "." + lastName.toLowerCase() + "@example.com")
            .address(address).department(department).city(city)
            .password(passwordEncoder.encode("1234"))
            .userActive(true)
            .roles(Set.of(role))
            .build();
    }

    // ── Helper: build extra orders for Maria & Jorge dashboards ─────────────────
    private List<OrderModel> buildExtraOrders(UserModel[] patients, UserModel maria, UserModel jorge) {
        List<OrderModel> orders = new ArrayList<>();

        String[] medDesc = {
            "Infección respiratoria alta con cuadro clínico compatible con faringoamigdalitis bacteriana. Iniciar amoxicilina 500 mg cada 8 horas por 7 días vía oral.",
            "Sintomatología dispéptica recurrente con diagnóstico de gastritis crónica. Iniciar omeprazol 20 mg cada 12 horas antes de comidas por 30 días.",
            "Hipertensión arterial grado I sin compromiso de órgano blanco. Iniciar losartán 50 mg una vez al día con control en 4 semanas.",
            "Dislipidemia mixta con LDL elevado en control metabólico reciente. Indicar atorvastatina 20 mg una vez al día en la noche.",
            "Trastorno de ansiedad generalizada con repercusión funcional moderada. Indicar alprazolam 0.25 mg cada 12 horas por 15 días con seguimiento.",
        };
        String[] labDesc = {
            "Control metabólico de diabetes mellitus tipo 2. Solicitar hemoglobina glicosilada, glicemia basal y perfil lipídico.",
            "Seguimiento de función renal en paciente con nefropatía crónica. Solicitar creatinina sérica, BUN y uroanálisis.",
            "Control hormonal tiroideo por hipotiroidismo en manejo. Solicitar TSH, T3 y T4 libre.",
            "Cuadro de fatiga persistente con sospecha de anemia ferropénica. Solicitar hemograma completo, ferritina y vitamina B12.",
            "Exámenes preoperatorios para procedimiento programado. Solicitar hemograma, tiempos de coagulación, grupo sanguíneo y Rh.",
        };
        String[] specDesc = {
            "Lumbalgia crónica con limitación funcional sin respuesta al manejo conservador. Se requiere valoración por ortopedia para definición terapéutica.",
            "Hallazgos sugestivos de cardiopatía isquémica en electrocardiograma de control. Solicitar valoración por cardiología y seguimiento especializado.",
            "Cefalea recurrente de difícil manejo con episodios incapacitantes. Se requiere valoración neurológica y estudio diagnóstico complementario.",
            "Hipotiroidismo descompensado con síntomas sistémicos progresivos. Solicitar valoración por endocrinología para ajuste de esquema.",
            "Diagnóstico confirmado de gastritis erosiva sin respuesta al tratamiento inicial. Se requiere valoración especializada en gastroenterología.",
        };

        Constants.OrderStatus[] statuses = {
            Constants.OrderStatus.PENDING,
            Constants.OrderStatus.PENDING,
            Constants.OrderStatus.REQUESTING,
            Constants.OrderStatus.AUTHORIZED,
            Constants.OrderStatus.AUTHORIZED,
            Constants.OrderStatus.COMPLETED,
        };

        Constants.OrderType[] types = {
            Constants.OrderType.MEDICATION,
            Constants.OrderType.LAB_APPOINTMENT,
            Constants.OrderType.SPECIALIST_APPOINTMENT,
        };

        for (int i = 0; i < patients.length; i++) {
            UserModel patient = patients[i];

            for (int j = 0; j < 2; j++) {
                Constants.OrderType   type   = types[(i + j) % types.length];
                Constants.OrderStatus status = statuses[(i + j) % statuses.length];

                String desc;
                if (type == Constants.OrderType.MEDICATION) {
                    desc = medDesc[i % medDesc.length];
                } else if (type == Constants.OrderType.LAB_APPOINTMENT) {
                    desc = labDesc[i % labDesc.length];
                } else {
                    desc = specDesc[i % specDesc.length];
                }

                OrderModel.OrderModelBuilder builder = OrderModel.builder()
                    .orderType(type)
                    .status(status)
                    .description(desc)
                    .patient(patient)
                    .doctor(jorge)
                    .createdAt(LocalDateTime.now().minusDays(i + j + 1));

                if (status == Constants.OrderStatus.AUTHORIZED
                        || status == Constants.OrderStatus.COMPLETED) {
                    builder.authorizedBy(maria).authorizedAt(LocalDateTime.now().minusDays(i));
                }

                orders.add(builder.build());
            }

            // Extra PENDING order for first 8 patients → more work for Maria
            if (i < 8) {
                orders.add(OrderModel.builder()
                    .orderType(Constants.OrderType.LAB_APPOINTMENT)
                    .status(Constants.OrderStatus.PENDING)
                    .description(labDesc[(i + 2) % labDesc.length])
                    .patient(patient)
                    .doctor(jorge)
                    .createdAt(LocalDateTime.now().minusDays(i + 3))
                    .build());
            }
        }

        return orders;
    }

    // ── Helper: build extra scheduled/finished appointments for Jorge ────────────
    private List<AppointmentModel> buildExtraAppointments(UserModel jorge, UserModel[] patients) {
        List<AppointmentModel> appts = new ArrayList<>();
        LocalDate today = LocalDate.now();

        // Today: 8 appointments at 20-min intervals starting 06:20
        // (06:00 and 09:00 are already taken by user1's original appointments)
        LocalTime[] todayTimes = {
            LocalTime.of(6, 20), LocalTime.of(6, 40),
            LocalTime.of(7, 0),  LocalTime.of(7, 20),
            LocalTime.of(7, 40), LocalTime.of(10, 0),
            LocalTime.of(10, 20), LocalTime.of(10, 40)
        };
        for (int i = 0; i < todayTimes.length && i < patients.length; i++) {
            if (!appointmentRepository.existsByDoctorAndDateAndTime(jorge, today, todayTimes[i])) {
                appts.add(AppointmentModel.builder()
                    .date(today).time(todayTimes[i])
                    .place(Constants.AppointmentPlace.CLINIC_CENTER)
                    .status(Constants.AppointmentStatus.SCHEDULED)
                    .doctor(jorge).patient(patients[i])
                    .build());
            }
        }

        // Upcoming: next 5 working days, ~4-5 appointments each
        int patientIdx = 0;
        LocalTime[] upcomingTimes = {
            LocalTime.of(8, 0), LocalTime.of(8, 20), LocalTime.of(8, 40),
            LocalTime.of(9, 0), LocalTime.of(9, 20)
        };
        for (int day = 1; day <= 7 && patientIdx < patients.length; day++) {
            LocalDate date = today.plusDays(day);
            if (date.getDayOfWeek() == DayOfWeek.SUNDAY) continue;
            for (int t = 0; t < upcomingTimes.length && patientIdx < patients.length; t++, patientIdx++) {
                LocalTime time = upcomingTimes[t];
                if (!appointmentRepository.existsByDoctorAndDateAndTime(jorge, date, time)) {
                    appts.add(AppointmentModel.builder()
                        .date(date).time(time)
                        .place(Constants.AppointmentPlace.CLINIC_CENTER)
                        .status(Constants.AppointmentStatus.SCHEDULED)
                        .doctor(jorge).patient(patients[patientIdx % patients.length])
                        .build());
                }
                patientIdx++;
            }
        }

        // Past: 12 finished appointments across last 14 days
        LocalTime[] pastTimes = {
            LocalTime.of(8, 0),  LocalTime.of(9, 0),  LocalTime.of(10, 0),
            LocalTime.of(11, 0), LocalTime.of(14, 0), LocalTime.of(15, 0)
        };
        int finishedCount = 0;
        for (int day = 1; day <= 14 && finishedCount < 12; day++) {
            LocalDate date = today.minusDays(day);
            if (date.getDayOfWeek() == DayOfWeek.SUNDAY) continue;
            for (int t = 0; t < pastTimes.length && finishedCount < 12; t++, finishedCount++) {
                LocalTime time = pastTimes[t];
                if (!appointmentRepository.existsByDoctorAndDateAndTime(jorge, date, time)) {
                    appts.add(AppointmentModel.builder()
                        .date(date).time(time)
                        .place(Constants.AppointmentPlace.CLINIC_CENTER)
                        .status(Constants.AppointmentStatus.FINISHED)
                        .doctor(jorge).patient(patients[finishedCount % patients.length])
                        .build());
                }
            }
        }

        return appts;
    }

    private void generateAppointmentsForMedicalStaff() {
        List<UserModel> medicalStaff = userRepository.findByRolesRoleName("ROLE_MEDICAL_STAFF");
        for (UserModel doctor : medicalStaff) {
            LocalTime startTime = doctor.getHoraryStart();
            LocalTime endTime   = doctor.getHoraryEnd();
            LocalDate startDate = LocalDate.now();
            LocalDate endDate   = startDate.plusWeeks(1);

            for (LocalDate date = startDate; date.isBefore(endDate); date = date.plusDays(1)) {
                if (date.getDayOfWeek() != DayOfWeek.SUNDAY) {
                    LocalTime currentTime = startTime;
                    while (currentTime.isBefore(endTime)) {
                        if (currentTime.isBefore(LocalTime.of(12, 0)) || currentTime.isAfter(LocalTime.of(13, 40))) {
                            if (!appointmentRepository.existsByDoctorAndDateAndTime(doctor, date, currentTime)) {
                                AppointmentModel appointment = AppointmentModel.builder()
                                    .date(date).time(currentTime)
                                    .place(doctor.getMedicalSpecialty() == Constants.MedicalSpecialty.LABORATORY
                                        ? Constants.AppointmentPlace.DIAGNOSTIC_CENTER
                                        : doctor.getMedicalSpecialty() == Constants.MedicalSpecialty.SPECIALIST
                                        ? Constants.AppointmentPlace.CLINIC_CENTER
                                        : doctor.getMedicalSpecialty() == Constants.MedicalSpecialty.DENTISTRY
                                        ? Constants.AppointmentPlace.DENTAL_CENTER
                                        : Constants.AppointmentPlace.CLINIC_CENTER)
                                    .status(Constants.AppointmentStatus.AVAILABLE)
                                    .doctor(doctor).build();
                                appointmentRepository.save(appointment);
                            }
                        }
                        currentTime = currentTime.plusMinutes(20);
                    }
                }
            }
        }
    }

    @Scheduled(cron = "0 0 0 * * ?")
    public void generateDailyAppointments() {
        generateAppointmentsForMedicalStaff();
    }
}