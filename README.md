# CS-465 Full Stack Development I

## Travlr Getaways | MEAN Stack Web Application

### Project Overview

This repository contains my completed full-stack web application for CS-465 Full Stack Development I at Southern New Hampshire University (SNHU). Travlr Getaways is a travel and hospitality application with a customer-facing website and an Angular administrative single-page application (SPA). It uses the MEAN stack: MongoDB, Express.js, Angular, and Node.js.

The customer-facing website presents travel packages using server-rendered Handlebars templates. The administrative application communicates with a RESTful API to retrieve, add, update, and delete travel package records stored in MongoDB. The final iteration implements authentication to protect administrative operations.

### Technologies Used

- **MongoDB and Mongoose:** Document-oriented database and schema-based data modeling.
- **Express.js and Node.js:** Server-side routing, application logic, RESTful API, and middleware.
- **Handlebars, HTML5, CSS3, and JavaScript:** Customer-facing pages and server-side rendering.
- **Angular and TypeScript:** Administrative SPA, reusable components, routing, and services.
- **Passport and JSON Web Tokens (JWT):** Authentication and protection of administrative API operations.
- **Postman:** API and authentication testing.
- **Git and GitHub:** Version control and portfolio documentation.
- **Visual Studio Code:** Development environment.

### Development Progress

**Module One:** Established the Express application, integrated the provided Travlr website template and static assets, configured the server and npm start command, tested the customer-facing website locally, and committed the initial project to GitHub.

**Subsequent Modules:** Developed dynamic Handlebars pages, implemented MongoDB data modeling, built RESTful API endpoints, and created an Angular SPA with reusable components and services for travel package management.

**Module Seven:** Implemented login authentication using Passport, JWTs, and salted password hashing. Protected administrative add, edit, and delete operations with token verification while keeping public trip retrieval available without authentication.

**Module Eight:** Completed the project documentation and final reflection for the portfolio.

### API Endpoints

| HTTP Method | Endpoint | Purpose | Access |
| --- | --- | --- | --- |
| GET | `/api/trips` | Retrieve all travel packages | Public |
| GET | `/api/trips/:tripCode` | Retrieve a specific travel package | Public |
| POST | `/api/trips` | Add a travel package | Authenticated |
| PUT | `/api/trips/:tripCode` | Update a travel package | Authenticated |
| DELETE | `/api/trips/:tripCode` | Delete a travel package | Authenticated |
| POST | `/api/register` | Register a user account | Public |
| POST | `/api/login` | Authenticate a user | Public |

### Environment Configuration

From the root project directory, create a local `.env` file from the example if one does not already exist:

```bash
cp .env.example .env
```

Generate a random JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Replace the JWT_SECRET placeholder in your local `.env` file with the generated value. Never commit the actual `.env` file or share your JWT secret.

### Running the Application Locally

1. Clone the repository and switch to the final `module8` branch.
2. Ensure MongoDB is running locally on port 27017.
3. Open a terminal in the root project directory and install the back-end dependencies:

   ```bash
   npm ci
   ```

4. If initializing a fresh database, follow the Database Initialization instructions below.

5. Start the Express server:

   ```bash
   npm start
   ```

6. Open a separate terminal in the root project directory and navigate to the Angular application:

   ```bash
   cd app_admin
   npm ci
   npx ng serve
   ```

7. Open the desired interface in a web browser:

   - Customer-facing website: http://localhost:3000
   - Administrative website: http://localhost:4200

### Database Initialization

For a fresh local MongoDB database, run the following command from the root project directory after installing the back-end dependencies:

```bash
node app_api/models/seed.js
```

This populates the database with the three original Travlr travel packages.

**Warning:** The seed script replaces existing trip records. Only run it when initializing or intentionally resetting the database.

### Administrator Registration

For local educational testing, use Postman to send a POST request to:

```text
http://localhost:3000/api/register
```

Provide the name, email, and password using the x-www-form-urlencoded request body. Use the registered credentials to log in to the Angular administrative website. Do not use actual personal passwords for test accounts.

### Testing Results

The following results were recorded during Module Seven testing:

- Angular production build: Passed.
- Angular automated unit tests: 17 of 17 passed.
- Back-end security testing: 18 of 18 checklist items passed.
- Authenticated CRUD operations: Passed.
- Login and logout functionality: Passed.
- Unauthorized API requests: Successfully rejected.
- Invalid and expired JWTs: Successfully rejected.
- Public website functionality: Passed.

### Known Security Limitations

This application is intended for local educational use and is not production-ready.

The Module Seven dependency audit reported 68 Angular vulnerabilities, including 8 in non-development dependencies, and 3 moderate back-end vulnerabilities. Breaking dependency upgrades were deferred to preserve compatibility with the course environment. These counts reflect that earlier audit, not a new security scan.

Public account registration, browser-based JWT storage, and the absence of role-based authorization for administrative operations would require additional security improvements before production deployment.

---

## Module Eight: Final Reflection

### Architecture

Throughout the development of Travlr Getaways, I utilized different approaches to front-end development to support both the customer-facing website and the administrative application. The customer-facing website initially used Express.js, HTML, CSS, and JavaScript to deliver pages and support a traditional browsing experience. JavaScript provided the programming logic, while Express handled server-side routing and page delivery. As the application evolved, I incorporated Handlebars templates to dynamically render travel package information on the server. In contrast, the administrative application used Angular and TypeScript to create a single-page application (SPA). Rather than requiring an entire page reload when navigating between views, the SPA dynamically updates its components and communicates with the back end through RESTful API requests. This approach provides a more responsive experience for administrators when managing travel packages.

The back end utilized MongoDB because its document-oriented NoSQL architecture provides a flexible way to store and retrieve travel package information. Unlike relational databases that organize information into tables, MongoDB stores data in BSON documents that resemble JSON objects. This structure integrates effectively with the JavaScript-based MEAN stack. I also used Mongoose to define a schema for travel package records, which allowed the application to enforce required fields and appropriate data types while benefiting from MongoDB's document-based design. These characteristics made MongoDB a suitable database solution for Travlr Getaways.

### Functionality

JavaScript is a programming language used to implement application logic and interactive functionality, while JavaScript Object Notation (JSON) is a lightweight, language-independent format used to exchange structured data. Throughout the development of Travlr Getaways, JSON served as a means of communication between the front end and back end. For example, the Express RESTful API returned travel package information as JSON, which the Angular application retrieved through its HTTP client and displayed through its user interface. When an authenticated user added or updated a travel package, the application also transmitted structured data to the API for processing and storage in MongoDB.

One example of code refactoring involved transforming the original static travel page into a dynamic Handlebars template that retrieves and displays travel packages from the RESTful API through the travel controller. Another example involved organizing the Angular administrative interface into reusable components, including the Trip Card and Trip Listing components. I also centralized HTTP requests within the Trip Data Service instead of placing API communication logic throughout the user interface. These changes improved code organization, reduced duplication, and established a clearer separation of responsibilities. Reusable UI components improved development efficiency, visual consistency, maintainability, and testability because changes could be made within a single component and applied wherever that component was used.

### Testing

Through this course, I developed a stronger understanding of how HTTP methods and API endpoints support communication between different components of a full-stack application. In Travlr Getaways, I implemented and tested RESTful API endpoints using GET to retrieve travel information, POST to create new records, PUT to update existing records, and DELETE to remove records. For example, GET /api/trips retrieves the travel package listing, while PUT /api/trips/:tripCode updates an individual travel package. Each method serves a specific purpose and requires appropriate testing to verify that requests are processed correctly, responses contain the expected information, and database operations produce the intended results.

Adding security introduced additional testing requirements. I implemented authentication using Passport and JSON Web Tokens (JWT), along with salted password hashing to protect user credentials. The API verifies the token before allowing protected operations, rather than relying only on the front-end interface to restrict access. Using Postman, I tested API requests with valid, missing, invalid, and expired authentication tokens to verify that unauthorized requests were rejected while authorized operations remained functional. I also tested the Angular application and documented that all 17 automated unit tests and all 18 back-end security checklist items passed. This experience reinforced my understanding that effective full-stack testing must evaluate not only application functionality but also authentication, access restrictions, error handling, and the interaction between the front end, back end, and database.

### Reflection

Completing CS-465 has been a significant milestone in my professional transition into the computer science field. As someone pursuing a career in software engineering with an additional interest in data engineering, this course helped me develop a broader understanding of how individual technologies work together to create a functional software solution. Rather than focusing exclusively on programming, I gained practical experience in front-end development, back-end programming, database integration, RESTful API development, authentication, software testing, and technical documentation.

Developing Travlr Getaways also strengthened my ability to troubleshoot problems, integrate multiple technologies, and make informed software design decisions. I became more confident in working with the MEAN stack and applying software engineering principles such as modularity, code reusability, separation of concerns, and secure development practices.

As I complete my bachelor's degree in computer science and prepare for the next stage of my professional career, this project provides tangible evidence of my ability to develop a complete full-stack application. Incorporating this project into my GitHub portfolio allows me to demonstrate my technical capabilities to prospective employers. More importantly, this course has strengthened my confidence in my ability to continue learning, develop practical software solutions, and contribute effectively as a software engineer.

---

### Author

Justin Carlo Florida  
Bachelor of Science in Computer Science  
Southern New Hampshire University (SNHU)