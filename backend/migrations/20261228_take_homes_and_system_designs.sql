CREATE TABLE IF NOT EXISTS public.take_homes (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL,
    title TEXT NOT NULL,
    assignment_name TEXT NOT NULL DEFAULT '',
    solution_name TEXT NOT NULL DEFAULT '',
    assignment_text TEXT NOT NULL DEFAULT '',
    solution_text TEXT NOT NULL DEFAULT '',
    role TEXT NOT NULL DEFAULT 'generalist',
    seniority TEXT NOT NULL DEFAULT 'mid-level',
    verdict TEXT NOT NULL DEFAULT '',
    score INTEGER NOT NULL DEFAULT 0,
    dimensions JSONB NOT NULL DEFAULT '{}'::jsonb,
    summary TEXT NOT NULL DEFAULT '',
    strengths JSONB NOT NULL DEFAULT '[]'::jsonb,
    gaps JSONB NOT NULL DEFAULT '[]'::jsonb,
    feedback JSONB NOT NULL DEFAULT '[]'::jsonb,
    follow_up_questions JSONB NOT NULL DEFAULT '[]'::jsonb,
    next_steps JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_take_homes_user_created_at
    ON public.take_homes (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.system_designs (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL,
    title TEXT NOT NULL,
    brief TEXT NOT NULL DEFAULT '',
    role TEXT NOT NULL DEFAULT 'generalist',
    seniority TEXT NOT NULL DEFAULT 'mid-level',
    scene JSONB NOT NULL DEFAULT '{}'::jsonb,
    verdict TEXT NOT NULL DEFAULT '',
    score INTEGER NOT NULL DEFAULT 0,
    dimensions JSONB NOT NULL DEFAULT '{}'::jsonb,
    summary TEXT NOT NULL DEFAULT '',
    covered JSONB NOT NULL DEFAULT '[]'::jsonb,
    gaps JSONB NOT NULL DEFAULT '[]'::jsonb,
    feedback JSONB NOT NULL DEFAULT '[]'::jsonb,
    follow_up_questions JSONB NOT NULL DEFAULT '[]'::jsonb,
    next_steps JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_system_designs_user_created_at
    ON public.system_designs (user_id, created_at DESC);
