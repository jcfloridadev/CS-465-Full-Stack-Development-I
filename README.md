# CS-465 Full Stack Development I

## Travlr Getaways | MEAN Stack Web Application

### Project Overview

This repository contains my coursework and development projects for CS-465 Full Stack Development I at Southern New Hampshire University (SNHU). The primary project, **Travlr Getaways**, focuses on developing a full-stack travel and hospitality web application using the MEAN stack: MongoDB, Express.js, Angular, and Node.js.

The application is being developed incrementally throughout the course, beginning with a customer-facing website served through Node.js and Express.js.

### Module One: Node.js and Express Web Application

In Module One, I established the initial application structure using Node.js and Express.js. I integrated the provided Travlr Getaways website template into an Express application and configured the server to deliver the website's static resources.

**Key accomplishments:**
- Initialized a Node.js project and installed Express.js.
- Configured an Express web server using `app.js`.
- Organized HTML, CSS, and image assets inside the `public` directory.
- Implemented static file serving through Express middleware.
- Configured the `npm start` command.
- Tested the customer-facing website and its navigation through `http://localhost:3000`.
- Committed and pushed the application to the `module1` GitHub branch.

### Technologies Used

- **Node.js:** JavaScript runtime environment.
- **Express.js:** Web application framework and static file server.
- **HTML5 and CSS3:** Customer-facing website structure and styling.
- **Git and GitHub:** Version control and project management.
- **Visual Studio Code:** Development environment.

MongoDB and Angular will be incorporated during later stages of the course.

### Running the Application Locally

1. Clone this repository and switch to the `module1` branch.
2. Open the repository directory in Terminal.
3. Install project dependencies:

   `npm install`

4. Start the Express server:

   `npm start`

5. Open `http://localhost:3000` in a web browser.

### Project Status

**Module One:** Initial Express application completed and locally tested.

Additional development and enhancements will be documented as the course progresses.


## Module Seven - Security and Authentication

The Travlr application now includes administrator login
authentication using Passport, JSON Web Tokens (JWT),
and salted password hashing.

Administrative Add, Edit, and Delete operations require
a valid authentication token. Public trip retrieval
remains available without authentication.

### Environment Configuration

From the root project directory, create a local .env file:

    cp .env.example .env

Generate a random JWT secret:

    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

Replace the JWT_SECRET placeholder in .env with the
generated value. Never commit the actual .env file.

### Running the Application

1. Ensure MongoDB is running on port 27017.
2. Install back-end dependencies using npm ci.
3. Start the Express server using npm start.
4. Open a separate terminal and navigate to app_admin.
5. Install Angular dependencies using npm ci.
6. Start Angular using npx ng serve.

Public website: http://localhost:3000

Administration website: http://localhost:4200


### Database Initialization

For a fresh local MongoDB database, run the following
command from the root project directory after installing
the back-end dependencies:

    node app_api/models/seed.js

This populates the database with the three original
Travlr travel packages.

Warning: The seed script replaces existing trip records.
Only run it when initializing or intentionally resetting
the database.


### Administrator Registration

Use Postman to send a POST request to:

    http://localhost:3000/api/register

Provide name, email, and password using the
x-www-form-urlencoded request body.

Use the registered credentials to log in to the
Angular administration website.

### Testing Results

- Angular production build: Passed
- Angular automated unit tests: 17 of 17 passed
- Back-end security testing: 18 of 18 checklist items passed
- Authenticated CRUD operations: Passed
- Login and logout functionality: Passed
- Unauthorized API requests: Successfully rejected
- Invalid and expired JWTs: Successfully rejected
- Public website functionality: Passed

### Known Security Limitations

This application is intended for local educational use.

The dependency audit reported 68 Angular vulnerabilities,
including 8 in non-development dependencies, and
3 moderate back-end vulnerabilities.

Breaking dependency upgrades were deferred to preserve
compatibility with the course environment.

Public registration and browser-based JWT storage
would require additional security improvements before
production deployment.


### Author

Justin Carlo Florida  
Bachelor of Science in Computer Science  
Southern New Hampshire University (SNHU)