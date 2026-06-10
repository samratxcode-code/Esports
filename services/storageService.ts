
import { Tournament, Registration, MatchType, MapName, PaymentStatus } from '../types';

const STORAGE_KEYS = {
  TOURNAMENTS: 'trishul_tournaments',
  REGISTRATIONS: 'trishul_registrations',
};

const INITIAL_TOURNAMENTS: Tournament[] = [
  {
    id: 't1',
    type: MatchType.SQUAD,
    map: MapName.ERANGEL,
    entryFee: 100,
    prizePool: 5000,
    totalSlots: 25,
    joinedCount: 18,
    startTime: '2024-06-20T18:00:00',
    status: 'UPCOMING',
    roomId: 'TRISHUL_ROOM_01',
    roomPass: 'BHAI_PASS_123'
  },
  {
    id: 't2',
    type: MatchType.SOLO,
    map: MapName.LIVIK,
    entryFee: 20,
    prizePool: 1000,
    totalSlots: 50,
    joinedCount: 42,
    startTime: '2024-06-21T20:00:00',
    status: 'UPCOMING'
  }
];

export const storageService = {
  getTournaments: (): Tournament[] => {
    const data = localStorage.getItem(STORAGE_KEYS.TOURNAMENTS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.TOURNAMENTS, JSON.stringify(INITIAL_TOURNAMENTS));
      return INITIAL_TOURNAMENTS;
    }
    return JSON.parse(data);
  },

  saveTournament: (tournament: Tournament) => {
    const list = storageService.getTournaments();
    const index = list.findIndex(t => t.id === tournament.id);
    if (index > -1) {
      list[index] = tournament;
    } else {
      list.push(tournament);
    }
    localStorage.setItem(STORAGE_KEYS.TOURNAMENTS, JSON.stringify(list));
  },

  deleteTournament: (id: string) => {
    const list = storageService.getTournaments();
    const filtered = list.filter(t => t.id !== id);
    localStorage.setItem(STORAGE_KEYS.TOURNAMENTS, JSON.stringify(filtered));
    
    // Also cleanup registrations for this tournament
    const regs = storageService.getRegistrations();
    const filteredRegs = regs.filter(r => r.tournamentId !== id);
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(filteredRegs));
  },

  getRegistrations: (): Registration[] => {
    const data = localStorage.getItem(STORAGE_KEYS.REGISTRATIONS);
    return data ? JSON.parse(data) : [];
  },

  saveRegistration: (registration: Registration) => {
    const list = storageService.getRegistrations();
    list.push(registration);
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(list));
    
    // Update tournament joined count
    const tournaments = storageService.getTournaments();
    const t = tournaments.find(x => x.id === registration.tournamentId);
    if (t) {
      t.joinedCount += 1;
      storageService.saveTournament(t);
    }
  },

  updateRegistrationStatus: (regId: string, status: PaymentStatus) => {
    const list = storageService.getRegistrations();
    const index = list.findIndex(r => r.id === regId);
    if (index > -1) {
      list[index].paymentStatus = status;
      localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(list));
    }
  }
};
