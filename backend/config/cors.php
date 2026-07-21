<?php

/**
 * CORS Configuration — GB Tourism API
 *
 * Allows the React/Vite frontend to call the Laravel API
 * running under XAMPP (port 80) and the Vite dev server (port 5173).
 *
 * Production: replace '*' patterns with your exact domain.
 */
return [

    /*
     | Routes that CORS headers will be applied to.
     | 'api/*' covers every /api/... endpoint.
     */
    'paths' => ['api/*'],

    /*
     | Allowed request methods.
     | '*' means GET, POST, PUT, PATCH, DELETE, OPTIONS, HEAD.
     */
    'allowed_methods' => ['*'],

    /*
     | Allowed origins (exact match).
     | Add your production domain here before deployment.
     */
    'allowed_origins' => [
        'http://localhost:5173',     // Vite dev server (default)
        'http://localhost:5174',     // Vite alt port
        'http://127.0.0.1:5173',
        'http://localhost:3000',     // CRA / alternate dev port
        'http://localhost:8080',     // XAMPP default
        'http://127.0.0.1',
    ],

    /*
     | Regex patterns for allowed origins (useful for subdomains).
     | Leave empty unless you need pattern matching.
     */
    'allowed_origins_patterns' => [],

    /*
     | Allowed request headers.
     | '*' means any header — includes Authorization, Content-Type, Accept.
     */
    'allowed_headers' => ['*'],

    /*
     | Response headers accessible to the browser JS.
     */
    'exposed_headers' => [],

    /*
     | How long (seconds) browsers may cache preflight responses.
     | 0 = no caching during development.
     */
    'max_age' => 0,

    /*
     | Set to true ONLY if you use cookies / sessions across origins.
     | Keep false for pure token-based (stateless) APIs.
     */
    'supports_credentials' => false,

];
