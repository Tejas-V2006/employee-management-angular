# EmployeeUi

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.3.17.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.

# Employee Management Portal (Angular + Spring Boot)

A responsive Employee Management web application built with **Angular (NgModule / non-standalone architecture)** and connected to a **Spring Boot** REST API backend. It supports full CRUD operations, live search, department filtering, and record sorting.

## Features

- **Employee Directory (`/view-employees`)**: Displays all employees in a sortable table with live headcount, department count, and average salary metrics.
- **Onboard Employee (`/add-employee`)**: Template-driven form with validation and department presets to create new employee records.
- **Edit Employee (`/edit-employee/:id`)**: Fetches individual employee details by ID and updates existing records via `PUT`.
- **Delete Employee**: Removes employee records with confirmation prompts and instant UI updates.
- **Search & Filter**: Filter employees dynamically by name, department pills, or look up exact records by Employee ID.
- **Custom 404 Handling (`/not-found`)**: Graceful fallback routing for invalid URLs.

## Tech Stack

- **Frontend**: Angular (NgModules, Reactive/Template-driven Forms, `HttpClient`, Angular Router), HTML5, CSS3
- **Backend**: Spring Boot, Spring Data JPA, RESTful Web Services (`http://localhost:8080/employee`)

## Project Structure

```text
src/app/
├── add-employee/       # Form component for adding new employees
├── edit-employee/      # Component for fetching by ID and updating records
├── view-employees/     # Directory table, KPI cards, filtering, and delete actions
├── not-found/          # 404 fallback page
├── services/           # Shared EmployeeService handling HTTP requests
└── employee.ts         # TypeScript model interface
