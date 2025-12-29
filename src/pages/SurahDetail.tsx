import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getSurahDetails, getAudioUrl } from '../services/api';
import { SurahDetail as SurahDetailType } from '../types';
import AudioPlayer from '../components/AudioPlayer';

const SurahDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [surah, setSurah] = useState<SurahDetailType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getSurahDetails(parseInt(id));
        setSurah(data);
      } catch (error) {
        console.error('Failed to fetch surah details', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (!surah) return <div className="text-center py-20">Surah not found</div>;

  return (
    <div className="pb-40 pt-6 px-4 max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link
          to="/"
          className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{surah.englishName}</h1>
          <p className="text-sm text-gray-500">{surah.englishNameTranslation} • {surah.numberOfAyahs} Ayahs</p>
        </div>
        <div className="ml-auto">
            <h2 className="font-arabic text-3xl text-emerald-800">{surah.name}</h2>
        </div>
      </div>

      {/* Bismillah */}
      <div className="text-center mb-12 font-arabic text-3xl text-gray-800 leading-loose">
        بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
      </div>

      <div className="space-y-8">
        {surah.ayahs.map((ayah) => (
          <div
            key={ayah.number}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50 hover:border-emerald-100 transition-colors"
          >
            <div className="flex justify-between items-start gap-4 mb-4">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold shrink-0">
                {ayah.numberInSurah}
              </span>
            </div>
            <p className="text-right font-arabic text-3xl leading-[2.5] text-gray-800 mb-4" dir="rtl">
              {ayah.text}
            </p>
          </div>
        ))}
      </div>

      <AudioPlayer 
        src={getAudioUrl(surah.number)} 
        title={`Surah ${surah.englishName} - Mishary Alafasy`} 
      />
    </div>
  );
};

export default SurahDetail;
