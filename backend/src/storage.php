<?php

declare(strict_types=1);

/* ChatGPT note: This file belongs to local backend draft storage.
   For immediate testing, drafts are stored in a JSON file.
   Later this can be replaced with MySQL without changing the frontend contract too much.
*/

function getDraftStoragePath(): string
{
    return __DIR__ . '/../storage/drafts.json';
}

function ensureDraftStorageExists(): void
{
    $storageDir = dirname(getDraftStoragePath());
    if (!is_dir($storageDir)) {
        mkdir($storageDir, 0777, true);
    }

    if (!file_exists(getDraftStoragePath())) {
        file_put_contents(getDraftStoragePath(), json_encode([], JSON_PRETTY_PRINT));
    }
}

function loadStoredDrafts(): array
{
    ensureDraftStorageExists();
    $raw = file_get_contents(getDraftStoragePath());
    $decoded = json_decode($raw ?: '[]', true);
    return is_array($decoded) ? $decoded : [];
}

function saveStoredDrafts(array $drafts): void
{
    ensureDraftStorageExists();
    file_put_contents(getDraftStoragePath(), json_encode(array_values($drafts), JSON_PRETTY_PRINT));
}
