
export enum MatchType {
  SOLO = 'SOLO',
  DUO = 'DUO',
  SQUAD = 'SQUAD'
}

export enum MapName {
  ERANGEL = 'ERANGEL',
  LIVIK = 'LIVIK',
  MIRAMAR = 'MIRAMAR',
  SANHOK = 'SANHOK'
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED'
}

export interface Tournament {
  id: string;
  type: MatchType;
  map: MapName;
  entryFee: number;
  prizePool: number;
  totalSlots: number;
  joinedCount: number;
  startTime: string;
  roomId?: string;
  roomPass?: string;
  status: 'UPCOMING' | 'ONGOING' | 'COMPLETED';
}

export interface Registration {
  id: string;
  tournamentId: string;
  teamName: string;
  players: Array<{
    ign: string;
    charId: string;
  }>;
  paymentStatus: PaymentStatus;
  registeredAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  teamName: string;
  finishes: number;
  totalPoints: number;
}
