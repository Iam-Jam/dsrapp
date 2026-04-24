<?php

declare(strict_types=1);

/* ChatGPT note: This file belongs to backend routing.
   Add new API endpoints here later for:
   - login
   - DSR save
   - DSR submit
   - DSR edit unlock
   - reports
   - exports
*/

require_once __DIR__ . '/storage.php';

function handleRequest(string $method, string $uri): array
{
    $path = parse_url($uri, PHP_URL_PATH) ?: '/';

    if ($path === '/api/health') {
        return [
            'status' => 'ok',
            'message' => 'JS Fuel backend is running.',
        ];
    }

    if ($path === '/api/dsr/template') {
        return [
            'status' => 'ok',
            'message' => 'DSR template endpoint placeholder',
        ];
    }

    if ($path === '/api/drafts' && $method === 'GET') {
        return [
            'status' => 'ok',
            'drafts' => loadStoredDrafts(),
        ];
    }

    if ($path === '/api/drafts' && $method === 'POST') {
        $input = json_decode(file_get_contents('php://input') ?: '[]', true);
        $drafts = isset($input['drafts']) && is_array($input['drafts']) ? $input['drafts'] : [];
        saveStoredDrafts($drafts);

        return [
            'status' => 'ok',
            'saved_count' => count($drafts),
        ];
    }

    return [
        'status' => 'not_found',
        'message' => 'Route not found',
        'method' => $method,
        'path' => $path,
    ];
}
