<?php

namespace App\Http\Controllers\Admin\Cms;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\TicketType;
use App\Services\Admin\Cms\TicketTypeService;
use Illuminate\Http\Request;
use App\Services\Support\QueryBuilderService;
use App\Services\Support\PaginationService;
use Inertia\Inertia;

class TicketTypeController extends Controller
{
    public function __construct(
        private readonly TicketTypeService $service,
    ) {}

    public function index(Request $request, Event $event, QueryBuilderService $qb, PaginationService $pagination)
    {
        $data = $this->service->list($request, $event, $qb, $pagination);
        
        return Inertia::render('Cms/TicketType/Index', [
            'event' => $data['event'],
            'filters' => $data['filters'],
            'ticketTypes' => $data['ticketTypes'],
        ]);
    }

    public function create(Event $event)
    {
        return Inertia::render('Cms/TicketType/Create', [
            'event' => $this->service->eventSummary($event),
            'defaults' => $this->service->defaults(),
        ]);
    }

    public function store(Request $request, Event $event)
    {
        $this->service->create($request, $event);

        return redirect()
            ->route('cms.events.ticket-types.index', $event->id)
            ->with('success', 'Ticket type berhasil dibuat.');
    }

    public function edit(Event $event, TicketType $ticketType)
    {
        $ticketType = $this->service->ensureBelongsToEvent($event, $ticketType);

        return Inertia::render('Cms/TicketType/Edit', [
            'event' => $this->service->eventSummary($event),
            'ticketType' => $this->service->getForEdit($ticketType),
        ]);
    }

    public function update(Request $request, Event $event, TicketType $ticketType)
    {
        $ticketType = $this->service->ensureBelongsToEvent($event, $ticketType);

        $this->service->update($request, $ticketType);

        return redirect()
            ->route('cms.events.ticket-types.edit', [$event->id, $ticketType->id])
            ->with('success', 'Ticket type berhasil diperbarui.');
    }

    public function destroy(Event $event, TicketType $ticketType)
    {
        $ticketType = $this->service->ensureBelongsToEvent($event, $ticketType);

        $this->service->delete($ticketType);

        return redirect()
            ->route('cms.events.ticket-types.index', $event->id)
            ->with('success', 'Ticket type berhasil dihapus.');
    }
}
