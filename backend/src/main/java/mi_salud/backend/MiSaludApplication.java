package mi_salud.backend;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import mi_salud.backend.services.DataInitializerService;

@SpringBootApplication
public class MiSaludApplication {

	public static void main(String[] args) {
		SpringApplication.run(MiSaludApplication.class, args);
	}
	
	@Bean
	CommandLineRunner run(DataInitializerService dataInitializerService) {
		return (args) -> {
			dataInitializerService.initializeData();
		};
	}
}
