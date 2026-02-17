<?php

namespace App\Http\Controllers\Admin\Cms;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Services\Admin\Cms\EventService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EventController extends Controller
{
    public function __construct(private readonly EventService $eventService) {}

    public function index(Request $request)
    {
        $data = $this->eventService->list($request);

        return Inertia::render('Cms/Events/Index', [
            'filters' => $data['filters'],
            'events'  => $data['events'],
        ]);
    }

    public function create()
    {
        // nanti isi options (timezone, location_type, status default, dll)
        return Inertia::render('Cms/Events/CreateEdit', [
            'defaults' => $this->eventService->defaults(),
        ]);
    }

    public function store(Request $request)
    {
        $event = $this->eventService->create($request);

        return redirect()->route('cms.events.edit', $event)
            ->with('success', 'Event berhasil dibuat.');
    }

    public function edit(Event $event)
    {
        return Inertia::render('Cms/Events/CreateEdit', [
            'event' => $this->eventService->getForEdit($event),
        ]);
    }

    public function update(Request $request, Event $event)
    {
        $this->eventService->update($request, $event);

        return back()->with('success', 'Event berhasil diperbarui.');
    }

    public function destroy(Event $event)
    {
        $this->eventService->delete($event);

        return redirect()->route('cms.events.index')
            ->with('success', 'Event berhasil dihapus.');
    }
}
