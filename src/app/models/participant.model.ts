import { User } from './user.model';
import { Evenement } from './event.model';

export interface Participant extends User {
  nom: string;
  prenom: string;
  dateInscription: string;
  evenements: Evenement[];
}