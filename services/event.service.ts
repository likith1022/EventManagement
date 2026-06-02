import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EventModel } from '../store/Event.State';
@Injectable({
  providedIn: 'root',
})
export class EventService {
  constructor(private http:HttpClient){}

  url = "http://localhost:3000/event";
  getEvents(){
    return this.http.get<EventModel[]>(this.url);
  }

  addEvent(event:EventModel){
    return this.http.post<EventModel>(this.url,event);
  }

  updateEvent(event:EventModel){
    return this.http.put<EventModel>(
      `${this.url}/${event.id}`,event
    );
  }

  deleteEvent(id:number){
    return this.http.delete(`${this.url}/${id}`);
  }
}
