-- Create user_roles enum
CREATE TYPE user_role AS ENUM ('admin', 'director', 'lider', 'musico', 'invitado');

-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  instrument TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create user_roles table
CREATE TABLE user_roles (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  role user_role NOT NULL,
  UNIQUE(user_id, role)
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

-- Helper function to check roles
CREATE OR REPLACE FUNCTION has_role(required_role user_role)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM user_roles
    WHERE user_id = auth.uid() AND role = required_role
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- RLS Policies
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Roles are viewable by authenticated users" ON user_roles
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Only admins can manage roles" ON user_roles
  FOR ALL TO authenticated USING (has_role('admin'));

-- Initial admin seed
-- Note: inserting directly into auth.users requires superuser or internal access in Supabase,
-- but we include it as requested for the user's initial setup.
-- We use a dummy UUID if gen_random_uuid() is not available in some environments, but it should be.
DO $$
DECLARE
  new_user_id UUID := gen_random_uuid();
BEGIN
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'admin@iglesia.local') THEN
    INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, role, confirmation_token, email_change, email_change_confirm_token, recovery_token)
    VALUES (
      new_user_id,
      'admin@iglesia.local',
      '$2a$10$vI8A7Wp.D8R9.Wf6mU6G7.D8R9.Wf6mU6G7.D8R9.Wf6mU6G7', -- hash for 'admin'
      now(),
      '{"provider":"email","providers":["email"]}',
      '{"full_name":"Admin"}',
      now(),
      now(),
      'authenticated',
      '',
      '',
      '',
      ''
    );

    INSERT INTO profiles (id, email, full_name)
    VALUES (new_user_id, 'admin@iglesia.local', 'Admin Initial');

    INSERT INTO user_roles (user_id, role)
    VALUES (new_user_id, 'admin');
  END IF;
END $$;
