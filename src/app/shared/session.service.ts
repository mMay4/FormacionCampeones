import { Injectable } from '@angular/core';

export type UserRole='user'|'admin';

export interface AppUser {
  name: string;
  email: string;
  plan: 'Campeón' | 'Campeón en Ascenso';
  role?:UserRole;
}

export interface UserRecord extends AppUser {
  createdAt:string;
}

export interface PaymentRecord {
  id: string;
  date: string;
  amount: number;
  method: 'Tarjeta' | 'QR';
  concept: string;
  email?:string;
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
  private readonly usersKey='fdc_users';
  private readonly ticket='fdc_ticket';
  private readonly paymentsKey='fdc_payments';
  private readonly communityKey='fdc_community';
  private readonly savedKey='fdc_saved';
  private notice='';

  readonly adminEmail='admin@formaciondecampeones.com';
  readonly adminPassword='Admin123';

  get user():AppUser|null {
    const raw=localStorage.getItem(this.key);
    if(!raw) return null;
    try { return JSON.parse(raw) as AppUser; } catch { return null; }
  }

  get users():UserRecord[] {
    const raw=localStorage.getItem(this.usersKey);
    if(!raw) return [];
    try { return JSON.parse(raw) as UserRecord[]; } catch { return []; }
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
  get isAdmin():boolean { return this.user?.role==='admin'; }
  get isCommunityMember():boolean { return localStorage.getItem(this.communityKey)==='joined'; }

  register(name:string,email:string):void {
    const user:AppUser={name:name||'Campeón',email,plan:'Campeón',role:'user'};
    this.persistUser(user);
    this.upsertUserRecord(user);
    this.setNotice('Cuenta creada e inicio de sesión confirmado.');
  }

  login(email:string,password=''): 'admin'|'user'|'error' {
    const normalized=email.trim().toLowerCase();
    if(normalized===this.adminEmail){
      if(password!==this.adminPassword) return 'error';
      const admin:AppUser={name:'Administrador',email:this.adminEmail,plan:'Campeón en Ascenso',role:'admin'};
      this.persistUser(admin);
      this.setNotice('Inicio de sesión confirmado.');
      return 'admin';
    }

    const existing=this.users.find(x=>x.email.toLowerCase()===normalized);
    const profile=this.profile;
    const user:AppUser=existing
      ? {name:existing.name,email:existing.email,plan:existing.plan,role:'user'}
      : profile && profile.email.toLowerCase()===normalized && profile.role!=='admin'
        ? {...profile,role:'user'}
        : {name:'Campeón',email,plan:'Campeón',role:'user'};
    this.persistUser(user);
    this.upsertUserRecord(user);
    this.setNotice('Inicio de sesión confirmado.');
    return 'user';
  }

  subscribe(method:'Tarjeta'|'QR', amount=49):void {
    const u:AppUser=this.user??{name:'Campeón',email:'usuario@formaciondecampeones.com',plan:'Campeón',role:'user'};
    u.plan='Campeón en Ascenso';
    this.persistUser(u);
    if(u.role!=='admin') this.upsertUserRecord(u);
    const record:PaymentRecord={
      id:'PAY-'+Date.now().toString().slice(-8),
      date:new Date().toISOString(),
      amount,
      method,
      concept:'Membresía Campeón en Ascenso',
      email:u.email
    };
    localStorage.setItem(this.paymentsKey,JSON.stringify([record,...this.payments]));
    this.setNotice('Compra confirmada. Tu membresía Campeón en Ascenso está activa.');
  }

  setUserPlan(email:string,plan:'Campeón'|'Campeón en Ascenso'):void {
    const all=this.users;
    const index=all.findIndex(x=>x.email.toLowerCase()===email.toLowerCase());
    if(index>=0){
      all[index]={...all[index],plan};
      localStorage.setItem(this.usersKey,JSON.stringify(all));
    }
    const current=this.user;
    if(current && current.role!=='admin' && current.email.toLowerCase()===email.toLowerCase()){
      current.plan=plan;
      this.persistUser(current);
    }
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

  private get profile():AppUser|null {
    const raw=localStorage.getItem(this.profileKey);
    if(!raw) return null;
    try { return JSON.parse(raw) as AppUser; } catch { return null; }
  }

  private persistUser(user:AppUser):void {
    const raw=JSON.stringify(user);
    localStorage.setItem(this.key,raw);
    if(user.role!=='admin') localStorage.setItem(this.profileKey,raw);
  }

  private upsertUserRecord(user:AppUser):void {
    const all=this.users;
    const index=all.findIndex(x=>x.email.toLowerCase()===user.email.toLowerCase());
    if(index>=0){
      all[index]={...all[index],name:user.name,plan:user.plan,role:'user'};
    } else {
      all.unshift({...user,role:'user',createdAt:new Date().toISOString()});
    }
    localStorage.setItem(this.usersKey,JSON.stringify(all));
  }

  purchaseTicket(amount=80,concept='Entrada - El Poder de la Disciplina'):void {
    localStorage.setItem(this.ticket,'confirmed');
    const current=this.user;
    const record:PaymentRecord={
      id:'TCK-'+Date.now().toString().slice(-8),
      date:new Date().toISOString(),
      amount,
      method:'QR',
      concept,
      email:current?.email
    };
    localStorage.setItem(this.paymentsKey,JSON.stringify([record,...this.payments]));
    this.setNotice('Compra confirmada. Tu entrada ha sido registrada.');
  }

  setNotice(message:string):void { this.notice=message; }

  consumeNotice():string {
    const message=this.notice;
    this.notice='';
    return message;
  }
}
