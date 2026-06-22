# nuevsas

A production-ready Angular boilerplate organized with Clean Architecture.

## Tech stack
- Angular
- TypeScript
- HTML
- CSS

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm start
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Clean Architecture layers
- `src/domain/` — entities, value objects, repository interfaces, domain services
- `src/application/` — use cases, DTOs, application services
- `src/infrastructure/` — concrete implementations for repositories and external services
- `src/interfaces/` — Angular entry points, controllers, and adapters

## Example flow
The Angular interface layer calls an application use case, which coordinates domain objects and repository abstractions. Infrastructure provides the concrete repository implementation.
