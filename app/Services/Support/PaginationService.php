<?php

namespace App\Services\Support;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

class PaginationService
{
    /**
     * Default pagination config
     */
    protected int $defaultPerPage = 10;
    protected int $maxPerPage = 100;

    public function fromRequest(
        Builder $query,
        Request $request,
        array $allowedPerPage = [5, 10, 15, 25, 50, 100]
    ): LengthAwarePaginator {
        $perPage = (int) $request->input('perPage', $this->defaultPerPage);

        if (! in_array($perPage, $allowedPerPage, true)) {
            $perPage = $this->defaultPerPage;
        }

        return $query
            ->paginate($perPage)
            ->withQueryString();
    }

    public function fromArray(
        Builder $query,
        array $config = []
    ): LengthAwarePaginator {
        $perPage = (int) ($config['perPage'] ?? $this->defaultPerPage);

        if ($perPage < 1 || $perPage > $this->maxPerPage) {
            $perPage = $this->defaultPerPage;
        }

        return $query->paginate($perPage);
    }

    public function meta(LengthAwarePaginator $paginator): array
    {
        return [
            'current_page' => $paginator->currentPage(),
            'per_page'     => $paginator->perPage(),
            'total'        => $paginator->total(),
            'last_page'    => $paginator->lastPage(),
        ];
    }
}
