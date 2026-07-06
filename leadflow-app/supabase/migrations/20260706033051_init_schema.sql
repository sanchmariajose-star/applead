-- LeadFlow core schema: workspaces, membership/roles, leads, interacciones, tareas.
-- Multi-tenant: every row that belongs to a workspace carries workspace_id and is
-- gated by RLS through workspace_members.

create table workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  rubro text,
  created_at timestamptz not null default now()
);

create table workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'vendedor' check (role in ('admin', 'vendedor', 'solo_lectura')),
  created_at timestamptz not null default now(),
  unique (workspace_id, user_id)
);

create index workspace_members_user_id_idx on workspace_members(user_id);

create table leads (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  nombre text not null,
  telefono text,
  localidad text,
  origen text not null default 'WhatsApp'
    check (origen in ('Instagram', 'WhatsApp', 'Formulario web', 'Excel importado')),
  interes text,
  etapa text not null default 'nuevo' check (etapa in (
    'nuevo', 'contactado', 'respondio', 'calificado', 'reunion',
    'presupuesto', 'seguimiento', 'ganado', 'perdido', 'pausa'
  )),
  temperatura text not null default 'nuevo'
    check (temperatura in ('caliente', 'interes', 'nuevo', 'riesgo', 'perdido_probable')),
  contexto text,
  responsable_id uuid references auth.users(id) on delete set null,
  ultima_actividad_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index leads_workspace_id_idx on leads(workspace_id);
create index leads_workspace_etapa_idx on leads(workspace_id, etapa);

create table interacciones (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  lead_id uuid not null references leads(id) on delete cascade,
  tipo text not null check (tipo in ('mensaje', 'llamado', 'nota', 'cambio_etapa', 'sistema')),
  contenido text,
  autor_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index interacciones_lead_id_idx on interacciones(lead_id);

create table tareas (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  lead_id uuid not null references leads(id) on delete cascade,
  descripcion text not null,
  vence_at timestamptz,
  completada boolean not null default false,
  completada_at timestamptz,
  asignado_a uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index tareas_workspace_id_idx on tareas(workspace_id);
create index tareas_lead_id_idx on tareas(lead_id);

-- keep leads.updated_at current on every write
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger leads_set_updated_at
  before update on leads
  for each row
  execute function public.set_updated_at();

-- Membership helpers (security definer so RLS on workspace_members doesn't
-- recurse into itself when other tables' policies call these).
create or replace function public.is_workspace_member(ws_id uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from workspace_members
    where workspace_id = ws_id and user_id = auth.uid()
  );
$$;

create or replace function public.workspace_role(ws_id uuid)
returns text
language sql
security definer
stable
set search_path = public
as $$
  select role from workspace_members
  where workspace_id = ws_id and user_id = auth.uid()
  limit 1;
$$;

-- Atomic workspace creation: inserts the workspace and makes the creator its
-- admin in one call, avoiding an insert policy on workspaces that would
-- otherwise let anyone create a workspace with no membership row.
create or replace function public.create_workspace(workspace_name text, workspace_rubro text default null)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_id uuid;
begin
  insert into workspaces (name, rubro) values (workspace_name, workspace_rubro) returning id into new_id;
  insert into workspace_members (workspace_id, user_id, role) values (new_id, auth.uid(), 'admin');
  return new_id;
end;
$$;

alter table workspaces enable row level security;
alter table workspace_members enable row level security;
alter table leads enable row level security;
alter table interacciones enable row level security;
alter table tareas enable row level security;

create policy "members can view their workspace" on workspaces
  for select using (is_workspace_member(id));

create policy "admins can update their workspace" on workspaces
  for update using (workspace_role(id) = 'admin');

create policy "admins can delete their workspace" on workspaces
  for delete using (workspace_role(id) = 'admin');

create policy "members can view workspace membership" on workspace_members
  for select using (is_workspace_member(workspace_id));

create policy "admins can add members" on workspace_members
  for insert with check (workspace_role(workspace_id) = 'admin');

create policy "admins can update members" on workspace_members
  for update using (workspace_role(workspace_id) = 'admin');

create policy "admins can remove members" on workspace_members
  for delete using (workspace_role(workspace_id) = 'admin');

create policy "members can view leads" on leads
  for select using (is_workspace_member(workspace_id));

create policy "admins and vendedores can create leads" on leads
  for insert with check (workspace_role(workspace_id) in ('admin', 'vendedor'));

create policy "admins and vendedores can update leads" on leads
  for update using (workspace_role(workspace_id) in ('admin', 'vendedor'));

create policy "admins can delete leads" on leads
  for delete using (workspace_role(workspace_id) = 'admin');

create policy "members can view interacciones" on interacciones
  for select using (is_workspace_member(workspace_id));

create policy "admins and vendedores can create interacciones" on interacciones
  for insert with check (workspace_role(workspace_id) in ('admin', 'vendedor'));

create policy "admins can delete interacciones" on interacciones
  for delete using (workspace_role(workspace_id) = 'admin');

create policy "members can view tareas" on tareas
  for select using (is_workspace_member(workspace_id));

create policy "admins and vendedores can create tareas" on tareas
  for insert with check (workspace_role(workspace_id) in ('admin', 'vendedor'));

create policy "admins and vendedores can update tareas" on tareas
  for update using (workspace_role(workspace_id) in ('admin', 'vendedor'));

create policy "admins can delete tareas" on tareas
  for delete using (workspace_role(workspace_id) = 'admin');
