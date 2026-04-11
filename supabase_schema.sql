-- Supabase Schema for AI-Based Rural Healthcare Assistance System

-- 1. Create table for Symptom History
CREATE TABLE IF NOT EXISTS public.symptom_history (
    id UUID DEFAULT auth.uid() PRIMARY KEY, -- Alternatively use uuid_generate_v4() if not linking directly like this
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    symptoms TEXT[] NOT NULL,
    predicted_disease VARCHAR(255) NOT NULL,
    risk_level VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Note for id: since it's history, usually we want an auto-incrementing id or uuid for the history row.
-- Let's redefine carefully to ensure many history rows per user.
DROP TABLE IF EXISTS public.symptom_history;
CREATE TABLE public.symptom_history (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    symptoms TEXT[] NOT NULL,
    predicted_disease TEXT NOT NULL,
    risk_level TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for symptom_history
ALTER TABLE public.symptom_history ENABLE ROW LEVEL SECURITY;

-- Allow users to read their own history
CREATE POLICY "Users can view their own symptom history"
ON public.symptom_history FOR SELECT
USING (auth.uid() = user_id);

-- Allow users to insert their own history
CREATE POLICY "Users can insert their own symptom history"
ON public.symptom_history FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- 2. Create table for Health/Educational Content
CREATE TABLE IF NOT EXISTS public.health_content (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for health_content
ALTER TABLE public.health_content ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read content
CREATE POLICY "Anyone can view health content"
ON public.health_content FOR SELECT
USING (true);

-- Insert dummy educational content
INSERT INTO public.health_content (title, description, category) VALUES
('Maternal Care Basics', 'Proper nutrition and regular check-ups are essential during pregnancy. Ensure sufficient iron intake.', 'Maternal care'),
('Newborn Care Checklist', 'Keep the newborn warm. Breastfeed frequently. Wash hands before handling the baby.', 'Newborn care'),
('Basic Hygiene Practices', 'Wash hands with soap and water before meals and after using the restroom to prevent disease transmission.', 'Hygiene'),
('Standard Vaccination Schedule', 'Ensure children receive polio, measles, and rotavirus vaccines per health guidelines.', 'Vaccination');
