import { Organisateur } from './organisateur.model';

export interface Evenement {
  id?: number;
  titre: string;
  description: string;
  dateDebut: string;
  dateFin: string;
  lieu: string;
  capaciteMax: number;
  organisateur?: Organisateur;
}