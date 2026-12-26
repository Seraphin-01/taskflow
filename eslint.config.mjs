
// Importer les règles recommandées d'ESLint
import js from "@eslint/js";

// Importer les variables globales disponibles
import globals from "globals";

// Configuration ESLint
export default [
    {
        // Ignorer les dépendances
        ignores: ["node_modules/**"]
    },

    {
        // Analyser les fichiers JavaScript du projet
        files: ["assets/js/**/*.js"],

        // Configurer l'environnement JavaScript
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "script",

            // Reconnaître les variables du navigateur
            globals: {
                ...globals.browser
            }
        },

        // Appliquer les règles recommandées
        rules: {
            ...js.configs.recommended.rules
        }
    }
];
