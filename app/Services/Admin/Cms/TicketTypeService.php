<?php

namespace App\Services\Admin\Cms;

use App\Models\Event;
use App\Models\TicketType;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class TicketTypeService
{
    public function list(Request $request, Event $event): array
    {
        $filters = $request->validate([
            'q' => ['nullable', 'string', 'max:100'],
            'active' => ['nullable', 'in:all,active,inactive'],
            'sort' => ['nullable', 'in:newest,oldest,price_asc,price_desc,name_asc,name_desc'],
            'perPage' => ['nullable', 'integer', 'min:5', 'max:100'],
        ]);

        $q = $filters['q'] ?? null;
        $active = $filters['active'] ?? 'all';
        $sort = $filters['sort'] ?? 'newest';
        $perPage = $filters['perPage'] ?? 10;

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
                'sale_start_at',
                'sale_end_at',
                'is_active',
                'created_at',
            ])
            ->when($q, function ($qq) use ($q) {
                $qq->where(function ($w) use ($q) {
                    $w->where('name', 'ilike', "%{$q}%")
                        ->orWhere('description', 'ilike', "%{$q}%");
                });
            })
            ->when($active !== 'all', function ($qq) use ($active) {
                $qq->where('is_active', $active === 'active');
            });

        $query = match ($sort) {
            'oldest' => $query->orderBy('created_at', 'asc'),
            'price_asc' => $query->orderBy('price', 'asc'),
            'price_desc' => $query->orderBy('price', 'desc'),
            'name_asc' => $query->orderBy('name', 'asc'),
            'name_desc' => $query->orderBy('name', 'desc'),
            default => $query->orderBy('created_at', 'desc'),
        };

        $ticketTypes = $query->paginate($perPage)->withQueryString();

        return [
            'event' => $this->eventSummary($event),
            'filters' => [
                'q' => $q,
                'active' => $active,
                'sort' => $sort,
                'perPage' => $perPage,
            ],
            'ticketTypes' => $ticketTypes,
        ];
    }

    public function defaults(): array
    {
        return [
            'currency' => 'IDR',
            'price' => '0.00',
            'quota' => 0,
            'is_active' => true,
        ];
    }

    public function create(Request $request, Event $event): TicketType
    {
        $data = $this->validatedPayload($request);

        $data['event_id'] = $event->id;

        // Guard rule kecil: jika ada sale_end < sale_start, tolak
        $this->validateSaleWindow($data);

        return TicketType::create($data);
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
            'sale_start_at',
            'sale_end_at',
            'is_active',
            'created_at',
            'updated_at',
        ]);
    }

    public function update(Request $request, TicketType $ticketType): TicketType
    {
        $data = $this->validatedPayload($request);

        $this->validateSaleWindow($data);

        $ticketType->update($data);

        return $ticketType;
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
        if ((int)$ticketType->event_id !== (int)$event->id) {
            // Lebih baik 404 daripada 403 (jangan bocorin existence)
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

            'sale_start_at' => ['nullable', 'date'],
            'sale_end_at' => ['nullable', 'date'],

            'is_active' => ['required', 'boolean'],
        ]);
    }

    private function validateSaleWindow(array $data): void
    {
        $start = $data['sale_start_at'] ?? null;
        $end = $data['sale_end_at'] ?? null;

        if ($start && $end && strtotime($end) < strtotime($start)) {
            throw ValidationException::withMessages([
                'sale_end_at' => 'Waktu akhir penjualan harus setelah waktu mulai penjualan.',
            ]);
        }
    }
}
