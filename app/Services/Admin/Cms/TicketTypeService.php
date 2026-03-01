<?php

namespace App\Services\Admin\Cms;

use App\Models\Event;
use App\Models\TicketType;
use App\Services\Support\QueryBuilderService;
use App\Services\Support\PaginationService;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class TicketTypeService
{
    public function list(
        Request $request,
        Event $event,
        QueryBuilderService $qb,
        PaginationService $pagination
    ): array {
        $filters = $qb->fromRequest($request, [
            'q'       => ['nullable', 'string', 'max:100'],
            'status'  => ['nullable', 'in:draft,published,archived'],
            'date'    => ['nullable', 'date'],
            'sort'    => ['nullable', 'string'],
            'perPage' => ['nullable', 'integer'],
        ]);

        $query = TicketType::query()
            ->where('event_id', $event->id)
            ->select([
                'id',
                'event_id',
                'name',
                'description',
                'price',
                'currency',
                'quota',
                'sold',
                'max_per_order',
                'sale_start_at',
                'sale_end_at',
                'is_active',
                'created_at',
            ]);

        $query = $qb->search(
            $query,
            $filters['q'] ?? null,
            ['name', 'description']
        );

        $query = $qb->filter($query, $filters, [
            'active' => fn($q, $v) =>
            $v === 'all' ? null : $q->where('is_active', $v === 'active'),
        ]);

        $query = $qb->sort($query, $filters['sort'] ?? null, [
            'newest' => ['created_at', 'desc'],
            'oldest' => ['created_at', 'asc'],
            'price_asc' => ['price', 'asc'],
            'price_desc' => ['price', 'desc'],
            'name_asc' => ['name', 'asc'],
            'name_desc' => ['name', 'desc'],
        ]);

        $ticketTypes = $pagination->fromRequest($query, $request);

        return [
            'event' => $this->eventSummary($event),
            'filters' => $filters,
            'ticketTypes' => $ticketTypes,
        ];
    }

    public function defaults(): array
    {
        return [
            'currency' => 'IDR',
            'price' => '0.00',
            'quota' => 0,
            'max_per_order' => 10,
            'is_active' => true,
        ];
    }

    public function create(Request $request, Event $event): TicketType
    {
        $data = $this->validatedPayload($request);

        $data['event_id'] = $event->id;

        $this->validateSaleWindow($data);

        return TicketType::create($data);
    }

    public function update(Request $request, TicketType $ticketType): TicketType
    {
        $data = $this->validatedPayload($request);

        $this->validateSaleWindow($data);

        $ticketType->update($data);

        return $ticketType;
    }

    public function getForEdit(TicketType $ticketType): array
    {
        return $ticketType->only([
            'id',
            'event_id',
            'name',
            'description',
            'price',
            'currency',
            'quota',
            'sold',
            'max_per_order',
            'sale_start_at',
            'sale_end_at',
            'is_active',
            'created_at',
            'updated_at',
        ]);
    }

    public function delete(TicketType $ticketType): void
    {
        $ticketType->delete();
    }

    public function eventSummary(Event $event): array
    {
        return $event->only(['id', 'title', 'slug', 'event_date', 'start_time', 'status']);
    }

    public function ensureBelongsToEvent(Event $event, TicketType $ticketType): TicketType
    {
        if ($ticketType->event_id !== $event->id) {
            abort(404);
        }

        return $ticketType;
    }

    private function validatedPayload(Request $request): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'description' => ['nullable', 'string'],

            'price' => ['required', 'numeric', 'min:0'],
            'currency' => ['required', 'string', 'size:3'],

            'quota' => ['required', 'integer', 'min:0'],
            'max_per_order' => ['required', 'integer', 'min:1'],

            'sale_start_at' => ['nullable', 'date'],
            'sale_end_at' => ['nullable', 'date'],

            'is_active' => ['required', 'boolean'],
        ]);
    }

    private function validateSaleWindow(array $data): void
    {
        if (
            isset($data['sale_start_at'], $data['sale_end_at']) &&
            strtotime($data['sale_end_at']) < strtotime($data['sale_start_at'])
        ) {
            throw ValidationException::withMessages([
                'sale_end_at' => 'Waktu akhir penjualan harus setelah waktu mulai penjualan.',
            ]);
        }
    }
}
