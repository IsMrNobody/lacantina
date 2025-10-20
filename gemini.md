# Project: La Cantina

This is a Nuxt.js project for a web application named "La Cantina".

## Key Technologies

*   **Framework:** Nuxt.js (Vue.js)
*   **Styling:** SCSS (as seen in `assets/variables.scss`)
*   **Linting/Formatting:** ESLint, Prettier

## Project Structure

*   `assets/`: Contains global styles like `variables.scss`.
*   `components/`: Contains reusable Vue components, organized by feature (admin, history, paid, tienda).
*   `layouts/`: Defines the main layouts for different sections of the application (admin, default, error, paid, store).
*   `pages/`: Contains the application's views and routes.
*   `plugins/`: For integrating external libraries or custom scripts (e.g., `sweetAlert.js`, `sweetApi.js`).
*   `static/`: For static files like `favicon.ico` and `robots.txt`.
*   `store/`: Contains the Vuex store modules for state management (`carrito.js`, `order.js`, `products.js`).

## Configuration Files

*   `nuxt.config.js`: Main Nuxt.js configuration file.
*   `package.json`: Project dependencies and scripts.
*   `.eslintrc.js`: ESLint configuration.
*   `.prettierrc`: Prettier configuration.
*   `netlify.toml`: Configuration for Netlify deployments.
