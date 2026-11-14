import { Injectable } from '@angular/core';

export interface DemoUser {
  name: string;
  email: string;
  plan: 'Campeón' | 'Campeón en Ascenso';
}

export interface PaymentRecord {
  id: string;
  date: string;
  amount: number;
  method: 'Tarjeta' | 'QR';
  concept: string;
}

export type SavedContentType = 'video' | 'transmission' | 'blog';

export interface SavedContentRecord {
  type: SavedContentType;
  id: string;
  savedAt: string;
}

@Injectable({providedIn:'root'})
export class SessionService {
  private readonly key='fdc_user';
  private readonly profileKey='fdc_profile';
  private readonly ticket='fdc_ticket';
  private readonly paymentsKey='fdc_payments';
  private readonly communityKey='fdc_community';
  private readonly savedKey='fdc_saved';
  private notice='';

  get user():DemoUser|null {
    const raw=localStorage.getItem(this.key);
    if(!raw) return null;
    try { return JSON.parse(raw) as DemoUser; } catch { return null; }
  }

  get payments():PaymentRecord[] {
    const raw=localStorage.getItem(this.paymentsKey);
    if(!raw) return [];
    try { return JSON.parse(raw) as PaymentRecord[]; } catch { return []; }
  }

  get saved():SavedContentRecord[] {
    const raw=localStorage.getItem(this.savedKey);
    if(!raw) return [];
    try { return JSON.parse(raw) as SavedContentRecord[]; } catch { return []; }
  }

  get isSubscriber():boolean { return this.user?.plan==='Campeón en Ascenso'; }
  get isCommunityMember():boolean { return localStorage.getItem(this.communityKey)==='joined'; }

  register(name:string,email:string):void {
    const user:DemoUser={name:name||'Campeón',email,plan:'Campeón'};
    this.persistUser(user);
    this.setNotice('Cuenta creada e inicio de sesión confirmado.');
  }

  login(email:string):void {
    const profile=this.profile;
    const u:DemoUser=profile && profile.email===email
      ? profile
      : {name:profile?.name||'Campeón',email,plan:profile?.plan||'Campeón'};
    this.persistUser(u);
    this.setNotice('Inicio de sesión confirmado.');
  }

  subscribe(method:'Tarjeta'|'QR', amount=49):void {
    const u:DemoUser=this.user??{name:'Campeón',email:'usuario@formaciondecampeones.com',plan:'Campeón'};
    u.plan='Campeón en Ascenso';
    this.persistUser(u);
    const record:PaymentRecord={
      id:'PAY-'+Date.now().toString().slice(-8),
      date:new Date().toISOString(),
      amount,
      method,
      concept:'Membresía Campeón en Ascenso'
    };
    localStorage.setItem(this.paymentsKey,JSON.stringify([record,...this.payments]));
    this.setNotice('Compra confirmada. Tu membresía Campeón en Ascenso está activa.');
  }

  isSaved(type:SavedContentType,id:string):boolean {
    return this.saved.some(item=>item.type===type && item.id===id);
  }

  toggleSaved(type:SavedContentType,id:string):boolean {
    const current=this.saved;
    const index=current.findIndex(item=>item.type===type && item.id===id);
    if(index>=0){
      current.splice(index,1);
      localStorage.setItem(this.savedKey,JSON.stringify(current));
      this.setNotice('Contenido eliminado de guardados.');
      return false;
    }
    current.unshift({type,id,savedAt:new Date().toISOString()});
    localStorage.setItem(this.savedKey,JSON.stringify(current));
    this.setNotice('Contenido guardado en tu cuenta.');
    return true;
  }

  joinCommunity():void {
    localStorage.setItem(this.communityKey,'joined');
    this.setNotice('Ya formas parte de la comunidad de Campeones.');
  }

  leaveCommunity():void { localStorage.removeItem(this.communityKey); }

  logout():void {
    localStorage.removeItem(this.key);
    this.setNotice('Sesión cerrada correctamente.');
  }

  private get profile():DemoUser|null {
    const raw=localStorage.getItem(this.profileKey);
    if(!raw) return null;
    try { return JSON.parse(raw) as DemoUser; } catch { return null; }
  }

  private persistUser(user:DemoUser):void {
    const raw=JSON.stringify(user);
    localStorage.setItem(this.key,raw);
    localStorage.setItem(this.profileKey,raw);
  }

  purchaseTicket():void {
    localStorage.setItem(this.ticket,'confirmed');
    this.setNotice('Compra confirmada. Tu entrada ha sido registrada.');
  }

  setNotice(message:string):void { this.notice=message; }

  consumeNotice():string {
    const message=this.notice;
    this.notice='';
    return message;
  }
}
