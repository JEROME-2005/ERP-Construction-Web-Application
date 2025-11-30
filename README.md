# ConstructAI ERP System

A comprehensive Enterprise Resource Planning (ERP) system designed specifically for construction project management, built with Spring Boot and React.

## Overview

ConstructAI ERP is a modern, full-stack application that helps construction companies manage projects, budgets, invoicing, procurement, and resources efficiently. The system provides real-time visibility into project performance and financial metrics.

## Tech Stack

- **Backend:** Spring Boot (Java)
- **Frontend:** React with TypeScript
- **Database:** MySQL/MariaDB (InnoDB)
- **API Testing:** Postman
- **Database Management:** phpMyAdmin

## Features

- **Project Management:** Create and manage construction projects with budget tracking
- **Financial Tracking:** Monitor budgets, actual costs, and project profitability
- **Invoice Management:** Handle pending and completed invoices
- **Resource Planning:** Manage project resources and team allocation
- **Request for Quotation (RFI):** Track and manage RFIs from clients
- **Dashboard Analytics:** Real-time insights into active projects, budgets, and invoices
- **Client Management:** Maintain detailed client information and project associations
- **Multi-project Support:** Handle multiple concurrent construction projects

## Project Structure

```
ConstructAI-ERP/
├── src/
│   ├── main/
│   │   ├── java/com/constructai/
│   │   │   └── ConstructAIErpApplication.java
│   │   └── resources/
│   └── test/
│       └── java/com/constructai/
│           └── ConstructAIErpApplicationTests.java
├── target/
├── pom.xml
└── README.md
```

## Database Tables

The system includes the following main tables:

- **projects** - Construction project information
- **billing** - Invoice and billing details
- **boq** - Bill of Quantities
- **rfi** - Request for Information
- **users** - User accounts and roles

## Getting Started

### Prerequisites

- Java 17.0
- Spring Boot 3.2.0+
- Maven
- MySQL/MariaDB
- Node.js and npm (for frontend)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ConstructAI-ERP
   ```

2. **Backend Setup**
   ```bash
   # Navigate to backend directory
   cd backend
   
   # Build the project
   mvn clean install
   
   # Run the Spring Boot application
   mvn spring-boot:run
   ```
   The backend will start on `http://localhost:8080`

3. **Frontend Setup**
   ```bash
   # Navigate to frontend directory
   cd ../frontend
   
   # Install dependencies
   npm install
   
   # Start the React development server
   npm start
   ```
   The frontend will be available at `http://localhost:5173`

4. **Database Setup**
    - Access phpMyAdmin at `http://localhost/phpmyadmin`
    - Create a new database named `constructai_erp`
    - Import the provided SQL schema

## API Endpoints

### Projects

- **GET** `/api/projects` - Retrieve all projects
- **POST** `/api/projects` - Create a new project
- **PUT** `/api/projects/{id}` - Update a project
- **GET** `/api/projects/{id}` - Get project details

### Invoicing

- **GET** `/api/billing` - Retrieve billing records
- **POST** `/api/billing` - Create invoice

### RFI Management

- **GET** `/api/rfi` - Retrieve RFIs
- **POST** `/api/rfi` - Create new RFI

## Dashboard Metrics

The main dashboard displays:

- **Active Projects:** Currently running projects count
- **Total Budget:** Combined budget across all projects (LKR 1,502.0M)
- **Pending Invoices:** Count of unpaid invoices (12)
- **Open RFIs:** Number of outstanding RFIs (8)

## Sample Data

The system includes sample projects:

- **Finance Building** (PROJ-001) - Colombo 4 | Budget: LKR 1,500,000,000 | Client: LMC Developers
- **MEilion Isp** (p1002) - Kaluthara | Budget: LKR 2,000,000 | Client: Dsun
- **Commercial Building** (PROJ-002) - Colombo 03 | Budget: LKR 50,000,000 | Client: IcdC Developers

## Configuration

Key configuration files:

- `application.properties` - Spring Boot configuration
- `database.properties` - Database connection settings

## Development

### Running Tests

```bash
mvn test
```

### Building for Production

```bash
mvn clean package -DskipTests
```

## Troubleshooting

- **Port 8080 already in use:** Change the port in `application.properties`
- **Database connection failed:** Verify MySQL/MariaDB is running and credentials are correct
- **API 404 errors:** Ensure both backend and frontend servers are running

## Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## License

This project is proprietary software developed for ConstructAI.

## Support

For issues and questions:
- Create an issue in the repository
- Contact the development team
- Check the project documentation

## Future Enhancements

- Mobile application for on-site project tracking
- Advanced analytics and reporting
- Integration with accounting software
- Real-time collaboration tools
- Document management system
- Payment gateway integration

---

**Version:** 3.2.0  
**Last Updated:** November 2025