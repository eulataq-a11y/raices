-- Create profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  country TEXT DEFAULT 'Mexico',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create recipes table
CREATE TABLE IF NOT EXISTS public.recipes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  country TEXT NOT NULL DEFAULT 'Mexico',
  occasion TEXT,
  taught_by TEXT NOT NULL,
  taught_by_relation TEXT,
  category TEXT DEFAULT 'Otros',
  ingredients JSONB DEFAULT '[]'::jsonb,
  instructions TEXT,
  prep_time INTEGER,
  cook_time INTEGER,
  servings INTEGER,
  is_public BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create recipe_likes table
CREATE TABLE IF NOT EXISTS public.recipe_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recipe_id UUID NOT NULL REFERENCES public.recipes(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, recipe_id)
);

-- Create recipe_saves table
CREATE TABLE IF NOT EXISTS public.recipe_saves (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recipe_id UUID NOT NULL REFERENCES public.recipes(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, recipe_id)
);

-- Create family_groups table
CREATE TABLE IF NOT EXISTS public.family_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  is_private BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create family_members table
CREATE TABLE IF NOT EXISTS public.family_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES public.family_groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'member',
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(group_id, user_id)
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recipe_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recipe_saves ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.family_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.family_members ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "profiles_select_public" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE USING (auth.uid() = id);

-- Recipes policies
CREATE POLICY "recipes_select_public" ON public.recipes FOR SELECT USING (is_public = true OR auth.uid() = user_id);
CREATE POLICY "recipes_insert_own" ON public.recipes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "recipes_update_own" ON public.recipes FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "recipes_delete_own" ON public.recipes FOR DELETE USING (auth.uid() = user_id);

-- Recipe likes policies
CREATE POLICY "likes_select_all" ON public.recipe_likes FOR SELECT USING (true);
CREATE POLICY "likes_insert_own" ON public.recipe_likes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "likes_delete_own" ON public.recipe_likes FOR DELETE USING (auth.uid() = user_id);

-- Recipe saves policies
CREATE POLICY "saves_select_own" ON public.recipe_saves FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "saves_insert_own" ON public.recipe_saves FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "saves_delete_own" ON public.recipe_saves FOR DELETE USING (auth.uid() = user_id);

-- Family groups policies
CREATE POLICY "groups_select_members" ON public.family_groups FOR SELECT USING (
  NOT is_private OR 
  owner_id = auth.uid() OR 
  EXISTS (SELECT 1 FROM public.family_members WHERE group_id = id AND user_id = auth.uid())
);
CREATE POLICY "groups_insert_own" ON public.family_groups FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "groups_update_own" ON public.family_groups FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "groups_delete_own" ON public.family_groups FOR DELETE USING (auth.uid() = owner_id);

-- Family members policies
CREATE POLICY "members_select" ON public.family_members FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.family_groups WHERE id = group_id AND (NOT is_private OR owner_id = auth.uid()))
  OR user_id = auth.uid()
);
CREATE POLICY "members_insert_owner" ON public.family_members FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.family_groups WHERE id = group_id AND owner_id = auth.uid())
  OR user_id = auth.uid()
);
CREATE POLICY "members_delete" ON public.family_members FOR DELETE USING (
  user_id = auth.uid() OR
  EXISTS (SELECT 1 FROM public.family_groups WHERE id = group_id AND owner_id = auth.uid())
);
