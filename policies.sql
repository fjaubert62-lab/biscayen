-- Accès administrateur uniquement : ne créez pas de politique publique.
-- IMPORTANT : ces règles autorisent tous les comptes authentifiés.
-- Désactivez les inscriptions publiques dans Authentication > Sign In / Providers
-- et ne créez qu'un seul compte administrateur.
alter table public.adherents enable row level security;
alter table public.concours enable row level security;
alter table public.participants enable row level security;
alter table public.parties enable row level security;
alter table public.joueurs_parties enable row level security;

drop policy if exists "admin_all_adherents" on public.adherents;
create policy "admin_all_adherents" on public.adherents for all to authenticated using (true) with check (true);
drop policy if exists "admin_all_concours" on public.concours;
create policy "admin_all_concours" on public.concours for all to authenticated using (true) with check (true);
drop policy if exists "admin_all_participants" on public.participants;
create policy "admin_all_participants" on public.participants for all to authenticated using (true) with check (true);
drop policy if exists "admin_all_parties" on public.parties;
create policy "admin_all_parties" on public.parties for all to authenticated using (true) with check (true);
drop policy if exists "admin_all_joueurs_parties" on public.joueurs_parties;
create policy "admin_all_joueurs_parties" on public.joueurs_parties for all to authenticated using (true) with check (true);
