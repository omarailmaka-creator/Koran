import axios from 'axios';
import { Surah, SurahDetail } from '../types';

const API_BASE = 'https://api.alquran.cloud/v1';

export const getSurahs = async (): Promise<Surah[]> => {
  const response = await axios.get(`${API_BASE}/surah`);
  return response.data.data;
};

export const getSurahDetails = async (number: number): Promise<SurahDetail> => {
  const response = await axios.get(`${API_BASE}/surah/${number}`);
  return response.data.data;
};

export const getAudioUrl = (surahNumber: number): string => {
  // Pad the number with leading zeros (e.g., 1 -> 001, 12 -> 012)
  const paddedNumber = surahNumber.toString().padStart(3, '0');
  return `https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/${paddedNumber}.mp3`;
};
