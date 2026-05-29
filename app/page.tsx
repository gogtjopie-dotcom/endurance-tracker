'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { CalendarPlus, MapPin, Tv, Clock } from 'lucide-react';
import { format } from 'date-fns';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function EnduranceTracker() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSeries, setActiveSeries] = useState(['WEC', 'IMSA']);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('race_events')
      .select('*')
      .order('start_date', { ascending: true });
    
    if (data) setEvents(data);
    setLoading(false);
  };

  const syncToCalendar = async (event: any) => {
    const response = await fetch('/api/calendar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event })
    });
    const result = await response.json();
    if (result.success) {
      alert('🏎️ Race weekend successfully synced to your Google Calendar!');
    } else {
      alert('Error syncing: ' + result.error);
    }
  };

  const filteredEvents = events.filter(ev => activeSeries.includes(ev.series));

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-8 font-sans">
      <header className="max-w-5xl mx-auto mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">Endurance Grid</h1>
        <div className="flex gap-4 mb-6 pb-6 border-b border-neutral-800">
          <div className="flex gap-2">
            {['WEC', 'IMSA'].map(series => (
              <button
                key={series}
                onClick={() => setActiveSeries(prev => prev.includes(series) ? prev.filter(s => s !== series) : [...prev, series])}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeSeries.includes(series) ? 'bg-red-600 text-white' : 'bg-neutral-800 text-neutral-400'}`}
              >
                {series}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto space-y-6">
        {loading ? (
          <p className="text-neutral-500 animate-pulse">Loading schedule metrics...</p>
        ) : filteredEvents.length === 0 ? (
          <p className="text-neutral-500">No upcoming races found. Hit /api/scrape to load data.</p>
        ) : (
          filteredEvents.map((event) => (
            <div key={event.id} className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 shadow-xl flex flex-col md:flex-row justify-between gap-6">
              <div className="space-y-4 flex-1">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-red-500">{event.series}</span>
                  <h2 className="text-2xl font-semibold text-white">{event.event_name}</h2>
                  <div className="flex items-center gap-2 text-neutral-400 mt-1">
                    <MapPin size={16} />
                    <span className="text-sm">{event.circuit}</span>
                  </div>
                </div>

                {event.sessions.map((session: any) => (
                  <div key={session.session_id} className="bg-neutral-950 p-4 rounded-lg border border-neutral-800/50">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-medium text-white">{session.session_type}</span>
                      <div className="flex items-center gap-2 text-sm text-neutral-400">
                        <Clock size={14} />
                        <span>
                          {format(new Date(session.start_time_utc), 'MMM d, HH:mm')} UTC
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {session.classes.map((cls: string) => (
                        <span key={cls} className="px-2 py-1 bg-neutral-800 text-neutral-300 text-xs rounded-md">{cls}</span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-4 mt-2 pt-2 border-t border-neutral-800/50">
                      {session.broadcasters.map((broadcaster: any, idx: number) => (
                        <a key={idx} href={broadcaster.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                          <Tv size={14} />
                          <span>{broadcaster.region}: {broadcaster.platform}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center md:items-start justify-end md:w-48">
                <button 
                  onClick={() => syncToCalendar(event)}
                  className="w-full flex items-center justify-center gap-2 bg-white text-black hover:bg-neutral-200 px-4 py-3 rounded-lg font-medium transition-colors"
                >
                  <CalendarPlus size={18} />
                  <span>Sync to Cal</span>
                </button>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}