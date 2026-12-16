# HemswattWeb

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.


## Deployment to https://hemswatt.com (MilesWeb)

Every push to `main` builds the site and commits the result to the `milesweb` branch
(`.github/workflows/deploy-milesweb.yml`). cPanel pulls that branch. One-time setup in cPanel:

1. **SSL/TLS Status**: run AutoSSL first. `.htaccess` sends all visitors to `https://`.
2. **Git Version Control > Create**: clone
   `https://github.com/DevelperAvi/hemswatt-life-science.git` into `repositories/hemswatt`.
3. **Manage > Basic Information**: set the checked-out branch to `milesweb`.
4. **Manage > Pull or Deploy**: click **Update from Remote**, then **Deploy HEAD Commit**.
5. To make updates automatic, add this under **Cron Jobs**, every 15 minutes:

   ```bash
   cd $HOME/repositories/hemswatt && git pull -q --ff-only origin milesweb && cp -R site/. $HOME/public_html/
   ```

Do not edit the `milesweb` branch by hand or deploy `main` in cPanel: `main` is source code, not the built website.
After launch, submit `https://hemswatt.com/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).
Page title, description and structured data are in `src/index.html`.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
