export enum EventStatus{
    Active = 'Active',
    Cancelled = 'Cancelled'
}
export interface EventModel {
    id:number,
    name:string,
    description:string,
    location:string,
    date:string,
    status: EventStatus;
}

export interface EventState{
    events:EventModel[],
    loading:boolean,
    error: string | null
}
export const initialState:EventState = {
    events:[],
    loading:false,
    error:null
}