import { Injectable } from '@angular/core';
import { BLOGS, BlogItem, EVENTS, EventItem, TRANSMISSIONS, TransmissionItem, VIDEOS, VideoItem } from './content.data';

export type AdminContentType='video'|'transmission'|'blog';

export interface AdminContentInput {
  id?:string;
  type:AdminContentType;
  title:string;
  image:string;
  description:string;
  extra:string;
  category:string;
  status:TransmissionItem['status'];
  premium:boolean;
}

@Injectable({providedIn:'root'})
export class AdminService {
  get videos():VideoItem[]{ return VIDEOS; }
  get transmissions():TransmissionItem[]{ return TRANSMISSIONS; }
  get blogs():BlogItem[]{ return BLOGS; }
  get events():EventItem[]{ return EVENTS; }

  saveContent(input:AdminContentInput):string {
    const id=input.id || this.slug(input.title)+'-'+Date.now().toString().slice(-4);
    if(input.type==='video'){
      const value:VideoItem={id,title:input.title,image:input.image,duration:input.extra||'15:00',category:input.category||'Crecimiento',description:input.description,premium:input.premium};
      this.upsert(VIDEOS,value);
      this.persist('fdc_admin_videos',VIDEOS);
    } else if(input.type==='transmission'){
      const value:TransmissionItem={id,title:input.title,image:input.image,status:input.status||'PRÓXIMAMENTE',description:input.description,premium:input.premium};
      this.upsert(TRANSMISSIONS,value);
      this.persist('fdc_admin_transmissions',TRANSMISSIONS);
    } else {
      const value:BlogItem={id,title:input.title,image:input.image,reading:input.extra||'8 min',excerpt:input.description,content:[input.description,'Contenido publicado desde el panel de administración de Formación de Campeones.']};
      this.upsert(BLOGS,value);
      this.persist('fdc_admin_blogs',BLOGS);
    }
    return id;
  }

  removeContent(type:AdminContentType,id:string):void {
    const collection=type==='video'?VIDEOS:type==='transmission'?TRANSMISSIONS:BLOGS;
    if(collection.length<=1) return;
    const index=collection.findIndex(item=>item.id===id);
    if(index>=0) collection.splice(index,1);
    this.persist(type==='video'?'fdc_admin_videos':type==='transmission'?'fdc_admin_transmissions':'fdc_admin_blogs',collection);
  }

  togglePremium(type:'video'|'transmission',id:string):void {
    const collection=type==='video'?VIDEOS:TRANSMISSIONS;
    const item=collection.find(x=>x.id===id);
    if(item) item.premium=!item.premium;
    this.persist(type==='video'?'fdc_admin_videos':'fdc_admin_transmissions',collection);
  }

  saveEvent(event:EventItem):string {
    const id=event.id || this.slug(event.title)+'-'+Date.now().toString().slice(-4);
    const value={...event,id};
    this.upsert(EVENTS,value);
    this.persist('fdc_admin_events',EVENTS);
    return id;
  }

  removeEvent(id:string):void {
    if(EVENTS.length<=1) return;
    const index=EVENTS.findIndex(x=>x.id===id);
    if(index>=0) EVENTS.splice(index,1);
    if(EVENTS.length && !EVENTS.some(x=>x.featured)) EVENTS[0].featured=true;
    this.persist('fdc_admin_events',EVENTS);
  }

  setFeaturedEvent(id:string):void {
    EVENTS.forEach(x=>x.featured=x.id===id);
    const index=EVENTS.findIndex(x=>x.id===id);
    if(index>0){
      const [event]=EVENTS.splice(index,1);
      EVENTS.unshift(event);
    }
    this.persist('fdc_admin_events',EVENTS);
  }

  private upsert<T extends {id:string}>(collection:T[],value:T):void {
    const index=collection.findIndex(x=>x.id===value.id);
    if(index>=0) collection[index]=value;
    else collection.unshift(value);
  }

  private persist(key:string,value:unknown):void {
    localStorage.setItem(key,JSON.stringify(value));
  }

  private slug(value:string):string {
    return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'contenido';
  }
}
