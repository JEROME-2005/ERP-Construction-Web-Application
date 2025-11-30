✅ README for Spring Boot Backend (ConstructAI ERP Backend)
📌 Overview

This is the backend service for the ConstructAI ERP System, built using Spring Boot.
It provides RESTful APIs for managing projects, RFIs, procurement, billing, resources, analytics, and more.
The backend follows a clean layered architecture using controllers, services, repositories, DTOs, and entities.

🧱 Tech Stack

Java 17+

Spring Boot

Spring Web

Spring Data JPA

Hibernate

MySQL/PostgreSQL (based on your actual config)

Lombok

Maven

📂 Project Structure
src/
└── main/
├── java/com/constructai/
│    ├── config/          # CORS & global configurations
│    ├── controller/      # REST controllers
│    ├── dto/             # Data Transfer Objects
│    ├── entity/          # JPA entities
│    ├── enums/           # System enums
│    ├── exception/       # Custom exception handlers
│    ├── repository/      # JPA repositories
│    ├── service/         # Service interfaces
│    ├── service/impl/    # Service implementations
│    └── util/            # Helpers & utilities
└── resources/
├── application.properties / yml
├── data.sql
└── schema.sql

⚙️ Configuration

Update your database credentials in:

src/main/resources/application.properties

spring.datasource.url=jdbc:mysql://localhost:3306/constructai
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

▶️ Run the Application
Using Maven
mvn clean install
mvn spring-boot:run

Using IDE

Import as Maven project

Run ConstructAiErpApplication.java

Backend will run at:

http://localhost:8080

📡 API Endpoints (Examples)
Module	Endpoint	Method
Projects	/api/projects	GET / POST / PUT / DELETE
RFI	/api/rfi	GET / POST
Procurement	/api/procurement	GET / POST
Billing	/api/billing	GET / POST
Analytics	/api/analytics/kpi	GET
🛡️ CORS Support

CORS is enabled globally via:

config/CorsConfig.java

🧪 Testing

Basic test structure exists under:

src/test/java/


Run:

mvn test

📘 License

This project is proprietary to your ConstructAI ERP project.