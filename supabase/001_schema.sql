create table if not exists public.games (
  id           text primary key,
  titulo       text        not null,
  descripcion  text        not null default '',
  categoria    text        not null default 'Arcade',
  ruta_html    text        not null,
  estado       text        not null default 'disponible'
                            check (estado in ('disponible', 'proximamente')),
  color        text        not null default '#ff4d8d',
  destacable   text        not null default '',
  jugadores    smallint    not null default 1
                            check (jugadores between 1 and 4),
  orden        integer     not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists games_set_updated_at on public.games;
create trigger games_set_updated_at
  before update on public.games
  for each row execute function public.set_updated_at();

alter table public.games enable row level security;

drop policy if exists "games lectura publica" on public.games;
create policy "games lectura publica"
  on public.games
  for select
  to anon, authenticated
  using (true);

grant select on public.games to anon, authenticated;

create index if not exists games_orden_idx on public.games (orden, titulo);
