import { useLanguage } from '@/context/LanguageContext';
import { useListEvents } from '@workspace/api-client-react';
import { MapPin, Calendar, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

export default function Events() {
  const { t, lang } = useLanguage();
  const { data: events, isLoading } = useListEvents();

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return {
      day: d.getDate(),
      month: d.toLocaleString('en', { month: 'short' }).toUpperCase(),
      year: d.getFullYear(),
      full: d.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    };
  };

  return (
    <div className="min-h-screen bg-[#fdf8f5]">
      <div className="py-10 px-4 text-white text-center" style={{ background: `linear-gradient(135deg, ${MAROON}, #a01535)` }}>
        <Calendar className="w-8 h-8 mx-auto mb-3" style={{ color: GOLD }} />
        <h1 className="text-3xl md:text-4xl font-bold font-serif mb-2">{t('Upcoming Events', 'आगामी कार्यक्रम')}</h1>
        <p className="text-sm opacity-80">{t('Community events for the Prajapati Samaj', 'प्रजापति समाज के लिए सामुदायिक कार्यक्रम')}</p>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        {isLoading ? (
          <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="h-32 bg-gray-200 rounded-2xl animate-pulse" />)}</div>
        ) : events && events.length > 0 ? (
          <div className="space-y-5">
            {events.map((event, i) => {
              const date = formatDate(event.eventDate);
              return (
                <motion.div key={event.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex gap-5 hover:shadow-md transition-shadow">
                  <div className="rounded-xl text-center text-white min-w-[70px] py-3 px-2 shadow-sm" style={{ backgroundColor: MAROON }}>
                    <p className="text-2xl font-bold leading-tight">{date.day}</p>
                    <p className="text-xs font-semibold">{date.month}</p>
                    <p className="text-xs opacity-70">{date.year}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1">{lang === 'hi' ? event.titleHi : event.title}</h3>
                    {event.location && (
                      <p className="flex items-center gap-1 text-sm text-gray-500 mb-2">
                        <MapPin className="w-4 h-4 shrink-0" style={{ color: MAROON }} />{event.location}
                      </p>
                    )}
                    {(lang === 'hi' ? event.descriptionHi : event.description) && (
                      <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">{lang === 'hi' ? event.descriptionHi : event.description}</p>
                    )}
                  </div>
                  <div className="hidden sm:flex items-center">
                    <span className="text-xs font-medium px-3 py-1 rounded-full" style={{ backgroundColor: `${GOLD}30`, color: MAROON }}>{t('Upcoming', 'आगामी')}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <Calendar className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">{t('No upcoming events', 'कोई आगामी कार्यक्रम नहीं')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
