import { User } from './user.model';

export interface Organisateur extends User {
  nom: string;
  prenom: string;
  organisation: string;
}