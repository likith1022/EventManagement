import { createAction,props } from "@ngrx/store";
import { EventModel } from "./Event.State";
export const loadEvents = createAction(
    '[Event] Load Event'
)
export const loadEventSuccess = createAction(
    '[Event] Load Event Success',
    props<{events:EventModel[]}>()
)
export const loadEventFailure = createAction(
    '[Event] load Event Failure',
    props<{error:any}>()
)
export const addEvent = createAction(
    '[Event] add Event',
    props<{event:EventModel}>()
)
export const addEventSuccess = createAction(
    '[Event] add Event Success',
    props<{event:EventModel}>()
)
export const addEventFailure = createAction(
    '[Event] add Event Failure',
    props<{error:any}>()
)
export const updateEvent = createAction(
    '[Event] update Event',
    props<{event:EventModel}>()
)
export const updateEventSuccess = createAction(
    '[Event] update Event Success',
    props<{event:EventModel}>()
)
export const updateEventFailure = createAction(
    '[Event] update Event Failure',
    props<{error:any}>()
)
export const deleteEvent = createAction(
    '[Event] delete Event',
    props<{id:number}>()
)
export const deleteEventSuccess = createAction(
    '[Event] delete Event',
    props<{id:number}>()
)
export const deleteEventFailure = createAction(
    '[Event] delete Event Failure',
    props<{error:any}>()
)