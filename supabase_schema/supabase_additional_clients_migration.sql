-- ==============================================================================
-- Migration: Support Multiple Clients & Phone Numbers Per Case
-- File: supabase_additional_clients_migration.sql
-- Project: CaseBook
-- ==============================================================================
-- Adds `additional_clients JSONB DEFAULT '[]'::jsonb` to all case tables
-- and appends `additional_clients` to `public.all_cases_unified_view`.
-- Primary client remains in `client_name` / `client_number` for 100% compatibility.
-- ==============================================================================

ALTER TABLE IF EXISTS public.civilcases ADD COLUMN IF NOT EXISTS additional_clients JSONB DEFAULT '[]'::jsonb;
ALTER TABLE IF EXISTS public.statecases ADD COLUMN IF NOT EXISTS additional_clients JSONB DEFAULT '[]'::jsonb;
ALTER TABLE IF EXISTS public.criminalcases ADD COLUMN IF NOT EXISTS additional_clients JSONB DEFAULT '[]'::jsonb;
ALTER TABLE IF EXISTS public.familycases ADD COLUMN IF NOT EXISTS additional_clients JSONB DEFAULT '[]'::jsonb;
ALTER TABLE IF EXISTS public.revenuecases ADD COLUMN IF NOT EXISTS additional_clients JSONB DEFAULT '[]'::jsonb;
ALTER TABLE IF EXISTS public.misccivilcases ADD COLUMN IF NOT EXISTS additional_clients JSONB DEFAULT '[]'::jsonb;
ALTER TABLE IF EXISTS public.misccriminalcases ADD COLUMN IF NOT EXISTS additional_clients JSONB DEFAULT '[]'::jsonb;
ALTER TABLE IF EXISTS public.complaintcases ADD COLUMN IF NOT EXISTS additional_clients JSONB DEFAULT '[]'::jsonb;

CREATE OR REPLACE VIEW public.all_cases_unified_view AS

-- 1. Civil Cases
SELECT
    id, case_number, case_year,
    COALESCE(case_type, 'civil') AS case_type,
    case_name, filing_date, court_name,
    plaintiff AS first_party, defendant AS second_party, party_name,
    client_name, client_number,
    next_hearing, hearing_process, case_status, remark, disposal_comment, doc_link,
    NULL::text AS police_station, NULL::text AS crime_section, NULL::text AS crime_number,
    created_at, updated_at,
    COALESCE(additional_clients, '[]'::jsonb) AS additional_clients
FROM public.civilcases

UNION ALL

-- 2. State Cases
SELECT
    id, case_number, crime_year AS case_year,
    'state' AS case_type,
    case_name, filing_date, court_name,
    first_party, accused_name AS second_party, party_name,
    client_name, client_number,
    next_hearing, hearing_process, case_status, remark, disposal_comment, doc_link,
    police_station, crime_section, crime_number,
    created_at, updated_at,
    COALESCE(additional_clients, '[]'::jsonb) AS additional_clients
FROM public.statecases

UNION ALL

-- 3. Family Cases
SELECT
    id, case_number, case_year,
    'family' AS case_type,
    case_name, filing_date, court_name,
    petitioner AS first_party, respondent AS second_party, NULL::text AS party_name,
    client_name, client_number,
    next_hearing, hearing_process, case_status, remark, disposal_comment, doc_link,
    NULL::text AS police_station, NULL::text AS crime_section, NULL::text AS crime_number,
    created_at, updated_at,
    COALESCE(additional_clients, '[]'::jsonb) AS additional_clients
FROM public.familycases

UNION ALL

-- 4. Revenue Cases
SELECT
    id, case_number, case_year,
    'revenue' AS case_type,
    case_name, filing_date, court_name,
    applicant AS first_party, opposite_party AS second_party, NULL::text AS party_name,
    client_name, client_number,
    next_hearing, hearing_process, case_status, remark, disposal_comment, doc_link,
    NULL::text AS police_station, NULL::text AS crime_section, NULL::text AS crime_number,
    created_at, updated_at,
    COALESCE(additional_clients, '[]'::jsonb) AS additional_clients
FROM public.revenuecases

UNION ALL

-- 5. Misc Civil Cases
SELECT
    id, case_number, case_year,
    'misc_civil' AS case_type,
    case_name, filing_date, court_name,
    applicant AS first_party, opposite_party AS second_party, NULL::text AS party_name,
    client_name, client_number,
    next_hearing, hearing_process, case_status, remark, disposal_comment, doc_link,
    NULL::text AS police_station, NULL::text AS crime_section, NULL::text AS crime_number,
    created_at, updated_at,
    COALESCE(additional_clients, '[]'::jsonb) AS additional_clients
FROM public.misccivilcases

UNION ALL

-- 6. Misc Criminal Cases
SELECT
    id, case_number, crime_year AS case_year,
    'misc_criminal' AS case_type,
    case_name, filing_date, court_name,
    applicant AS first_party, opposite_party AS second_party, NULL::text AS party_name,
    client_name, client_number,
    next_hearing, hearing_process, case_status, remark, disposal_comment, doc_link,
    police_station, crime_section, NULL::text AS crime_number,
    created_at, updated_at,
    COALESCE(additional_clients, '[]'::jsonb) AS additional_clients
FROM public.misccriminalcases

UNION ALL

-- 7. Complaint Cases
SELECT
    id, case_number, case_year,
    'complaint' AS case_type,
    case_name, filing_date, court_name,
    complainant AS first_party, accused_name AS second_party, NULL::text AS party_name,
    client_name, client_number,
    next_hearing, hearing_process, case_status, remark, disposal_comment, doc_link,
    police_station, section_act AS crime_section, NULL::text AS crime_number,
    created_at, updated_at,
    COALESCE(additional_clients, '[]'::jsonb) AS additional_clients
FROM public.complaintcases;

GRANT SELECT ON public.all_cases_unified_view TO anon, authenticated, service_role;
