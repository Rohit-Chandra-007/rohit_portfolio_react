<?php

namespace App\Http\Controllers\Api\Admin\Concerns;

trait NormalizesPortfolioPayload
{
    protected function normalizeArrayField(mixed $value): array
    {
        if (is_array($value)) {
            return array_values(array_filter($value, fn ($item) => $item !== null && $item !== ''));
        }

        if (is_string($value)) {
            return array_values(array_filter(array_map('trim', explode(',', $value))));
        }

        return [];
    }
}
