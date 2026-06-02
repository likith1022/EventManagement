import { createEffect,Actions,ofType } from "@ngrx/effects";
import { catchError,of } from "rxjs";
import { mergeMap,map } from "rxjs";
import * as EventAction from "./Event.Actions";
import { EventService } from "../services/event.service";
import { Injectable,inject } from "@angular/core";

@Injectable()
export class eventEffects {
    actions$ = inject(Actions);
    constructor(private service:EventService){}

    loadEvents$ = createEffect(()=>
        this.actions$.pipe(
            ofType(EventAction.loadEvents),
            mergeMap(()=>
            this.service.getEvents().pipe(
                map(events => EventAction.loadEventSuccess({events})),
                catchError((error)=>
                of(EventAction.loadEventFailure({error}))
                )
            )
            )
        )
    );
    addevents$ = createEffect(()=>
        this.actions$.pipe(
            ofType(EventAction.addEvent),
            mergeMap((action)=>
            this.service.addEvent(action.event).pipe(
                map(events => EventAction.addEventSuccess({event:action.event})),
                catchError((error)=>
                of(EventAction.addEventFailure({error}))
                )
            )
            )
        )
    );
    updateEvent$ = createEffect(()=>
        this.actions$.pipe(
            ofType(EventAction.updateEvent),
            mergeMap((action)=>
            this.service.updateEvent(action.event).pipe(
                map(events => EventAction.updateEventSuccess({event:action.event})),
                catchError((error)=>
                of(EventAction.updateEventFailure({error}))
                )
            )
            )
        )
    );
    deleteEvent$ = createEffect(()=>
    this.actions$.pipe(
        ofType(EventAction.deleteEvent),
        mergeMap((action)=>
            this.service.deleteEvent(action.id).pipe(
                map(events => EventAction.deleteEventSuccess({id:action.id})),
                catchError((error)=>
                of(EventAction.deleteEventFailure({error}))
                )
            )
        )
    )
    )
}