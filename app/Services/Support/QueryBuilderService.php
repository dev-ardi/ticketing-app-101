<?php

namespace App\Services\Support;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

class QueryBuilderService
{
    /**
     * Apply search to query
     */
    public function search(
        Builder $query,
        ?string $keyword,
        array $columns
    ): Builder {
        if (blank($keyword)) {
            return $query;
        }

        return $query->where(function ($q) use ($keyword, $columns) {
            foreach ($columns as $column) {
                $q->orWhere($column, 'ILIKE', "%{$keyword}%");
            }
        });
    }

    /**
     * Apply sorting with whitelist
     */
    public function sort(
        Builder $query,
        ?string $sort,
        array $allowedSorts,
        string $defaultSort = 'created_at',
        string $defaultDirection = 'desc'
    ): Builder {
        if (! $sort || ! isset($allowedSorts[$sort])) {
            return $query->orderBy($defaultSort, $defaultDirection);
        }

        [$column, $direction] = $allowedSorts[$sort];

        return $query->orderBy($column, $direction);
    }

    /**
     * Apply filters
     */
    public function filter(
        Builder $query,
        array $filters,
        array $allowedFilters
    ): Builder {
        foreach ($allowedFilters as $key => $handler) {
            if (array_key_exists($key, $filters) && filled($filters[$key])) {
                $handler($query, $filters[$key]);
            }
        }

        return $query;
    }

    /**
     * Helper for Request based filters (CMS friendly)
     */
    public function fromRequest(Request $request, array $rules): array
    {
        return $request->validate($rules);
    }
}
