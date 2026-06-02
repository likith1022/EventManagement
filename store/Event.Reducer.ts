import { createReducer, on } from "@ngrx/store";
import * as EventAction from "./Event.Actions";
import { initialState } from "./Event.State";

export const eventReducer = createReducer(

    initialState,

    on(EventAction.loadEvents, (state) => ({
        ...state,
        loading: true,
        error: null
    })),

    on(EventAction.loadEventSuccess, (state, { events }) => ({
        ...state,
        events,
        loading: false,
        error: null
    })),

    on(EventAction.loadEventFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    on(EventAction.addEventSuccess, (state, { event }) => ({
        ...state,
        events: [...state.events, event],
        error: null
    })),

    on(EventAction.addEventFailure, (state, { error }) => ({
        ...state,
        error
    })),

    on(EventAction.updateEventSuccess, (state, { event }) => ({
        ...state,
        events: state.events.map(e =>
            e.id === event.id ? event : e
        ),
        error: null
    })),

    on(EventAction.updateEventFailure, (state, { error }) => ({
        ...state,
        error
    })),

    on(EventAction.deleteEventSuccess, (state, { id }) => ({
        ...state,
        events: state.events.filter(
            e => e.id !== id
        ),
        error: null
    })),

    on(EventAction.deleteEventFailure, (state, { error }) => ({
        ...state,
        error
    }))
);