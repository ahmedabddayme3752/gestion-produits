# GestionProduits

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.2.2.

## Prerequisites

- Node.js + npm
- Angular CLI (optional): `npm install -g @angular/cli`
- JSON Server (for the backend API): `npm install -g json-server`

## Install dependencies

```bash
cd /home/ahmed/Desktop/tp/gestion-produits
npm install
```

## Run JSON Server (Backend API)

Open **Terminal 1**:

```bash
cd /home/ahmed/Desktop/tp/gestion-produits
json-server --watch db.json
```

Useful URLs:
- API: `http://localhost:3000`
- Products endpoint: `http://localhost:3000/products`

## Development server (Angular Frontend)

Open **Terminal 2**:

```bash
cd /home/ahmed/Desktop/tp/gestion-produits
npm start
```

Then open:
- App: `http://localhost:4200`

Routes configured in this project:
- `http://localhost:4200/products`
- `http://localhost:4200/newProduct`
- `http://localhost:4200/EditProduct/:id`

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
