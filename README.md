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

Every push to `main` builds the site and uploads it to MilesWeb
(`.github/workflows/deploy-milesweb.yml`). One-time setup:

1. In the MilesWeb client area, confirm `hemswatt.com` is **Active** and points to MilesWeb's nameservers.
2. In cPanel, issue the SSL certificate. `.htaccess` sends all visitors to `https://`.
3. In GitHub, under **Settings > Secrets and variables > Actions**, add the secrets
   `MILESWEB_FTP_HOST`, `MILESWEB_FTP_USER` and `MILESWEB_FTP_PASSWORD`.
   If the FTP account opens directly inside the website folder, also add the variable `MILESWEB_FTP_DIR` = `.`
4. In the **Actions** tab, run "Deploy to MilesWeb (hemswatt.com)".
5. Add the site to [Google Search Console](https://search.google.com/search-console) and submit
   `https://hemswatt.com/sitemap.xml`.

Do not point cPanel's own Git feature at this repository's `main` branch: it copies the source code, not the built website.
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
