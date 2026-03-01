<?php

namespace App\Http\Controllers\Admin\Cms;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Services\Admin\Cms\EventService;
use App\Services\Support\QueryBuilderService;
use App\Services\Support\PaginationService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EventController extends Controller
{
    public function __construct(
        private readonly EventService $eventService
    ) {}

    public function index(Request $request, QueryBuilderService $qb, PaginationService $pagination)
    {
        $data = $this->eventService->list($request, $qb, $pagination);

        return Inertia::render('Cms/Event/Index', [
            'events'  => $data['events'],
            'filters' => $data['filters'],
        ]);
    }

    public function create()
    {
        return Inertia::render('Cms/Event/Create', [
            'defaults' => $this->eventService->defaults(),
        ]);
    }

    public function store(Request $request)
    {
        $event = $this->eventService->create($request);

        return redirect()
            ->route('cms.events.index', $event->id)
            ->with('success', 'Event berhasil dibuat.');
    }

    public function edit(Event $event)
    {
        return Inertia::render('Cms/Event/Edit', [
            'event' => $this->eventService->getForEdit($event),
        ]);
    }

    public function update(Request $request, Event $event)
    {
        $this->eventService->update($request, $event);

        return redirect()
            ->route('cms.events.index', $event->id)
            ->with('success', 'Event berhasil diperbarui.');
    }

    public function destroy(Event $event)
    {
        $this->eventService->delete($event);

        return redirect()
            ->route('cms.events.index')
            ->with('success', 'Event berhasil dihapus.');
    }
}
