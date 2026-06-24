-- Categories and Seasons
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE liturgical_seasons (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

-- Songs
CREATE TABLE songs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  artist TEXT,
  original_key TEXT,
  bpm INTEGER,
  time_signature TEXT,
  duration TEXT,
  language TEXT,
  lyrics TEXT,
  chords TEXT,
  youtube_url TEXT,
  spotify_url TEXT,
  multitracks_url TEXT,
  is_active BOOLEAN DEFAULT true,
  category_id INTEGER REFERENCES categories(id),
  season_id INTEGER REFERENCES liturgical_seasons(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Setlists
CREATE TABLE setlists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  date DATE,
  description TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Setlist Songs (for ordering)
CREATE TABLE setlist_songs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  setlist_id UUID REFERENCES setlists(id) ON DELETE CASCADE,
  song_id UUID REFERENCES songs(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  target_key TEXT,
  vocal_leader_id UUID REFERENCES profiles(id),
  notes TEXT
);

-- RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE liturgical_seasons ENABLE ROW LEVEL SECURITY;
ALTER TABLE songs ENABLE ROW LEVEL SECURITY;
ALTER TABLE setlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE setlist_songs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "ReadOnly for authenticated" ON categories FOR SELECT TO authenticated USING (true);
CREATE POLICY "ReadOnly for authenticated" ON liturgical_seasons FOR SELECT TO authenticated USING (true);
CREATE POLICY "ReadOnly for authenticated" ON songs FOR SELECT TO authenticated USING (true);
CREATE POLICY "ReadOnly for authenticated" ON setlists FOR SELECT TO authenticated USING (true);
CREATE POLICY "ReadOnly for authenticated" ON setlist_songs FOR SELECT TO authenticated USING (true);

-- Management policies (Director, Admin, Lider)
CREATE POLICY "Management for songs" ON songs
  FOR ALL TO authenticated USING (has_role('admin') OR has_role('director') OR has_role('lider'));

CREATE POLICY "Management for setlists" ON setlists
  FOR ALL TO authenticated USING (has_role('admin') OR has_role('director') OR has_role('lider'));

-- Seed data
INSERT INTO categories (name) VALUES ('Adoración'), ('Júbilo'), ('Ofrenda'), ('Comunión'), ('Especial');
INSERT INTO liturgical_seasons (name) VALUES ('Adviento'), ('Navidad'), ('Cuaresma'), ('Pascua'), ('Pentecostés'), ('Tiempo Ordinario');
