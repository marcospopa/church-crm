-- Events
CREATE TABLE events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  event_type TEXT,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE,
  location TEXT,
  setlist_id UUID REFERENCES setlists(id),
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Rehearsals
CREATE TABLE rehearsals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  notes TEXT
);

-- Assignments
CREATE TABLE assignments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  role TEXT,
  status TEXT DEFAULT 'pending',
  UNIQUE(event_id, profile_id)
);

-- Attendance
CREATE TABLE attendance (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  rehearsal_id UUID REFERENCES rehearsals(id) ON DELETE CASCADE,
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL,
  notes TEXT,
  UNIQUE(rehearsal_id, profile_id)
);

-- RLS
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE rehearsals ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Viewable by authenticated" ON events FOR SELECT TO authenticated USING (true);
CREATE POLICY "Viewable by authenticated" ON rehearsals FOR SELECT TO authenticated USING (true);
CREATE POLICY "Viewable by authenticated" ON assignments FOR SELECT TO authenticated USING (true);
CREATE POLICY "Viewable by authenticated" ON attendance FOR SELECT TO authenticated USING (true);
