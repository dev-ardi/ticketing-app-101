<?php

namespace App\Services\Admin\Cms;

use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class EventService
{
    public function list(Request $request): array
    {
        $filters = $request->validate([
            'q'      => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', 'in:draft,published,archived'],
            'date'   => ['nullable', 'date'], // filter by event_date
            'sort'   => ['nullable', 'in:newest,oldest,event_date_asc,event_date_desc'],
            'perPage' => ['nullable', 'integer', 'min:5', 'max:100'],
        ]);

        $q = $filters['q'] ?? null;
        $status = $filters['status'] ?? null;
        $date = $filters['date'] ?? null;
        $sort = $filters['sort'] ?? 'newest';
        $perPage = $filters['perPage'] ?? 10;

        $query = Event::query()
            ->select([
                'id',
                'title',
                'slug',
                'event_date',
                'start_time',
                'end_time',
                'status',
                'city',
                'location_type',
                'created_at',
            ])
            ->with(['createdBy:id,name'])
            ->when($q, function ($qq) use ($q) {
                $qq->where(function ($w) use ($q) {
                    $w->where('title', 'ilike', "%{$q}%")
                        ->orWhere('slug', 'ilike', "%{$q}%");
                });
            })
            ->when($status, fn($qq) => $qq->where('status', $status))
            ->when($date, fn($qq) => $qq->whereDate('event_date', $date));

        // Sorting
        $query = match ($sort) {
            'oldest' => $query->orderBy('created_at', 'asc'),
            'event_date_asc' => $query->orderBy('event_date', 'asc')->orderBy('start_time', 'asc'),
            'event_date_desc' => $query->orderBy('event_date', 'desc')->orderBy('start_time', 'desc'),
            default => $query->orderBy('created_at', 'desc'),
        };

        $events = $query
            ->paginate($perPage)
            ->withQueryString();

        return [
            'filters' => [
                'q' => $q,
                'status' => $status,
                'date' => $date,
                'sort' => $sort,
                'perPage' => $perPage,
            ],
            'events' => $events,
        ];
    }

    public function defaults(): array
    {
        return [
            'timezone' => 'Asia/Jakarta',
            'location_type' => 'offline',
            'status' => 'draft',
        ];
    }

    public function create(Request $request): Event
    {
        $data = $this->validatedPayload($request);

        // created_by dari admin guard
        $adminId = Auth::guard('admin')->id();
        $data['created_by'] = $adminId;

        // slug default dari title jika kosong
        if (blank($data['slug'] ?? null)) {
            $data['slug'] = Str::slug($data['title']);
        }

        // pastikan slug unik (sederhana dulu)
        $data['slug'] = $this->makeUniqueSlug($data['slug']);

        return Event::create($data);
    }

    public function getForEdit(Event $event): array
    {
        // kalau nanti ada relasi (ticketTypes, images) bisa di-load di sini
        $event->load(['createdBy:id,name']);

        return $event->only([
            'id',
            'title',
            'slug',
            'description',
            'event_date',
            'start_time',
            'end_time',
            'timezone',
            'location_type',
            'venue_name',
            'address',
            'city',
            'map_url',
            'status',
            'published_at',
            'cover_image_path',
            'created_by',
            'created_at',
            'updated_at',
        ]) + [
            'created_by_user' => $event->createdBy?->only(['id', 'name']),
        ];
    }

    public function update(Request $request, Event $event): Event
    {
        $data = $this->validatedPayload($request, $event->id);

        if (isset($data['slug']) && filled($data['slug'])) {
            $data['slug'] = $this->makeUniqueSlug(Str::slug($data['slug']), $event->id);
        } else {
            // jika slug dikosongkan di request, jangan timpa slug existing
            unset($data['slug']);
        }

        // auto set published_at saat publish pertama kali
        if (($data['status'] ?? null) === 'published' && $event->published_at === null) {
            $data['published_at'] = now();
        }

        // jika kembali ke draft/archived, biarkan published_at tetap (opsional)
        $event->update($data);

        return $event;
    }

    public function delete(Event $event): void
    {
        $event->delete();
    }

    private function validatedPayload(Request $request, ?int $ignoreId = null): array
    {
        // note: slug unik kita handle manual di makeUniqueSlug
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug'  => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],

            'event_date' => ['required', 'date'],
            'start_time' => ['required'],
            'end_time'   => ['nullable'],

            'timezone' => ['nullable', 'string', 'max:64'],

            'location_type' => ['required', 'in:offline,online,hybrid'],
            'venue_name' => ['nullable', 'string', 'max:255'],
            'address' => ['nullable', 'string'],
            'city' => ['nullable', 'string', 'max:120'],
            'map_url' => ['nullable', 'string'],

            'status' => ['required', 'in:draft,published,archived'],

            'cover_image_path' => ['nullable', 'string', 'max:255'],
        ]);
    }

    private function makeUniqueSlug(string $baseSlug, ?int $ignoreId = null): string
    {
        $slug = $baseSlug;
        $i = 2;

        while (
            Event::query()
            ->when($ignoreId, fn($q) => $q->where('id', '!=', $ignoreId))
            ->where('slug', $slug)
            ->exists()
        ) {
            $slug = "{$baseSlug}-{$i}";
            $i++;
        }

        return $slug;
    }
}
