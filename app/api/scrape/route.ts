import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET() {
  try {
    const fallbackRaces = [
      {
        id: "wec_2026_lemans_24h",
        series: "WEC",
        event_name: "24 Hours of Le Mans",
        circuit: "Circuit de la Sarthe, France",
        start_date: "2026-06-13",
        sessions: [
          {
            session_id: "wec_2026_lemans_race",
            session_type: "Official Race",
            start_time_utc: "2026-06-13T14:00:00Z",
            end_time_utc: "2026-06-14T14:00:00Z",
            classes: ["Hypercar", "LMGT3"],
            broadcasters: [
              { region: "Global", platform: "FIA WEC TV", link: "https://fiawec.tv" },
              { region: "US", platform: "Max / Eurosport", link: "https://max.com" }
            ]
          }
        ]
      },
      {
        id: "wec_2026_saopaulo_6h",
        series: "WEC",
        event_name: "Rolex 6 Hours of São Paulo",
        circuit: "Interlagos Circuit, Brazil",
        start_date: "2026-07-12",
        sessions: [
          {
            session_id: "wec_2026_saopaulo_race",
            session_type: "Official Race",
            start_time_utc: "2026-07-12T15:00:00Z",
            end_time_utc: "2026-07-12T21:00:00Z",
            classes: ["Hypercar", "LMGT3"],
            broadcasters: [
              { region: "Global", platform: "FIA WEC TV", link: "https://fiawec.tv" }
            ]
          }
        ]
      },
      {
        id: "wec_2026_cota",
        series: "WEC",
        event_name: "Lone Star Le Mans",
        circuit: "Circuit of the Americas, USA",
        start_date: "2026-09-06",
        sessions: [
          {
            session_id: "wec_2026_cota_race",
            session_type: "Official Race",
            start_time_utc: "2026-09-06T18:00:00Z",
            end_time_utc: "2026-09-07T00:00:00Z",
            classes: ["Hypercar", "LMGT3"],
            broadcasters: [
              { region: "Global", platform: "FIA WEC TV", link: "https://fiawec.tv" }
            ]
          }
        ]
      },
      {
        id: "wec_2026_fuji_6h",
        series: "WEC",
        event_name: "6 Hours of Fuji",
        circuit: "Fuji Speedway, Japan",
        start_date: "2026-09-27",
        sessions: [
          {
            session_id: "wec_2026_fuji_race",
            session_type: "Official Race",
            start_time_utc: "2026-09-27T02:00:00Z",
            end_time_utc: "2026-09-27+08:00:00Z",
            classes: ["Hypercar", "LMGT3"],
            broadcasters: [
              { region: "Global", platform: "FIA WEC TV", link: "https://fiawec.tv" }
            ]
          }
        ]
      },
      {
        id: "wec_2026_qatar_1812",
        series: "WEC",
        event_name: "Qatar 1812km",
        circuit: "Lusail International Circuit, Qatar",
        start_date: "2026-10-24",
        sessions: [
          {
            session_id: "wec_2026_qatar_race",
            session_type: "Official Race",
            start_time_utc: "2026-10-24T10:00:00Z",
            end_time_utc: "2026-10-24T20:00:00Z",
            classes: ["Hypercar", "LMGT3"],
            broadcasters: [
              { region: "Global", platform: "FIA WEC TV", link: "https://fiawec.tv" }
            ]
          }
        ]
      },
      {
        id: "wec_2026_bahrain_8h",
        series: "WEC",
        event_name: "Bapco Energies 8 Hours of Bahrain",
        circuit: "Bahrain International Circuit, Bahrain",
        start_date: "2026-11-07",
        sessions: [
          {
            session_id: "wec_2026_bahrain_race",
            session_type: "Official Race",
            start_time_utc: "2026-11-07T11:00:00Z",
            end_time_utc: "2026-11-07T19:00:00Z",
            classes: ["Hypercar", "LMGT3"],
            broadcasters: [
              { region: "Global", platform: "FIA WEC TV", link: "https://fiawec.tv" }
            ]
          }
        ]
      },
      {
        id: "imsa_2026_watkins_glen",
        series: "IMSA",
        event_name: "Sahlen's Six Hours of The Glen",
        circuit: "Watkins Glen International, NY",
        start_date: "2026-06-28",
        sessions: [
          {
            session_id: "imsa_2026_glen_race",
            session_type: "Official Race",
            start_time_utc: "2026-06-28T15:00:00Z",
            end_time_utc: "2026-06-28T21:00:00Z",
            classes: ["GTP", "LMP2", "GTD PRO", "GTD"],
            broadcasters: [
              { region: "US", platform: "Peacock", link: "https://peacocktv.com" },
              { region: "Global", platform: "IMSA.tv", link: "https://imsa.tv" }
            ]
          }
        ]
      },
      {
        id: "imsa_2026_mosport",
        series: "IMSA",
        event_name: "Chevrolet Grand Prix",
        circuit: "Canadian Tire Motorsport Park, Canada",
        start_date: "2026-07-12",
        sessions: [
          {
            session_id: "imsa_2026_mosport_race",
            session_type: "Official Race",
            start_time_utc: "2026-07-12T15:00:00Z",
            end_time_utc: "2026-07-12T17:40:00Z",
            classes: ["LMP2", "GTD PRO", "GTD"],
            broadcasters: [
              { region: "US", platform: "Peacock", link: "https://peacocktv.com" },
              { region: "Global", platform: "IMSA.tv", link: "https://imsa.tv" }
            ]
          }
        ]
      },
      {
        id: "imsa_2026_road_america",
        series: "IMSA",
        event_name: "Motul SportsCar Endurance Grand Prix",
        circuit: "Road America, WI",
        start_date: "2026-08-02",
        sessions: [
          {
            session_id: "imsa_2026_ra_race",
            session_type: "Official Race",
            start_time_utc: "2026-08-02T19:00:00Z",
            end_time_utc: "2026-08-03T01:00:00Z",
            classes: ["GTP", "LMP2", "GTD PRO", "GTD"],
            broadcasters: [
              { region: "US", platform: "Peacock", link: "https://peacocktv.com" },
              { region: "Global", platform: "IMSA.tv", link: "https://imsa.tv" }
            ]
          }
        ]
      },
      {
        id: "imsa_2026_vir",
        series: "IMSA",
        event_name: "Michelin GT Challenge at VIR",
        circuit: "VIRginia International Raceway, VA",
        start_date: "2026-08-23",
        sessions: [
          {
            session_id: "imsa_2026_vir_race",
            session_type: "Official Race",
            start_time_utc: "2026-08-23T18:00:00Z",
            end_time_utc: "2026-08-23T20:40:00Z",
            classes: ["GTD PRO", "GTD"],
            broadcasters: [
              { region: "US", platform: "Peacock", link: "https://peacocktv.com" },
              { region: "Global", platform: "IMSA.tv", link: "https://imsa.tv" }
            ]
          }
        ]
      },
      {
        id: "imsa_2026_indianapolis",
        series: "IMSA",
        event_name: "TireRack.com Battle On The Bricks",
        circuit: "Indianapolis Motor Speedway, IN",
        start_date: "2026-09-20",
        sessions: [
          {
            session_id: "imsa_2026_indy_race",
            session_type: "Official Race",
            start_time_utc: "2026-09-20T17:00:00Z",
            end_time_utc: "2026-09-20T23:00:00Z",
            classes: ["GTP", "LMP2", "GTD PRO", "GTD"],
            broadcasters: [
              { region: "US", platform: "Peacock", link: "https://peacocktv.com" },
              { region: "Global", platform: "IMSA.tv", link: "https://imsa.tv" }
            ]
          }
        ]
      },
      {
        id: "imsa_2026_petitlemans",
        series: "IMSA",
        event_name: "Motul Petit Le Mans",
        circuit: "Michelin Raceway Road Atlanta, GA",
        start_date: "2026-10-03",
        sessions: [
          {
            session_id: "imsa_2026_petit_race",
            session_type: "Official Race",
            start_time_utc: "2026-10-03T16:00:00Z",
            end_time_utc: "2026-10-04T02:00:00Z",
            classes: ["GTP", "LMP2", "GTD PRO", "GTD"],
            broadcasters: [
              { region: "US", platform: "Peacock", link: "https://peacocktv.com" },
              { region: "Global", platform: "IMSA.tv", link: "https://imsa.tv" }
            ]
          }
        ]
      }
    ];

    const { error } = await supabase
      .from('race_events')
      .upsert(fallbackRaces, { onConflict: 'id' });

    if (error) throw error;

    return NextResponse.json({ 
      success: true, 
      message: "Race database metrics successfully populated with full 2026 calendar!", 
      count: fallbackRaces.length 
    });

  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}