import { createFeatureSelector,createSelector } from "@ngrx/store";
import { EventState, EventStatus } from "./Event.State";

export const selectEventState = createFeatureSelector<EventState>('events');
export const selectEvent = createSelector(
    selectEventState,
    state => state.events
);
export const selectLoading = createSelector(
    selectEventState,
    state => state.loading
);
export const selectError = createSelector(
    selectEventState,
    state => state.error
    
);
export const selectTotalEvents = createSelector(
    selectEvent,
    events => events.length
); 
export const selectActiveEvents = createSelector(
    selectEvent,
    events => events.filter(
        e => e.status === EventStatus.Active
    ).length
);
export const selectCancelledEvents = createSelector(
    selectEvent,
    events => events.filter(
        e => e.status === EventStatus.Cancelled
    ).length
);
export const  selectEventById = (id:number) => createSelector(
    selectEvent,
    events => events.find(e => e.id === id)
);