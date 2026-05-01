drop table if exists chunks cascade;
drop function if exists match_chunks cascade;

create table chunks (
  id uuid primary key default gen_random_uuid(),
  document_id uuid references documents(id) on delete cascade,
  content text not null,
  embedding vector(3072),
  created_at timestamp with time zone default now()
);

create or replace function match_chunks(
  query_embedding vector(3072),
  match_count int default 5
)
returns table (
  id uuid,
  content text,
  document_id uuid,
  similarity float
)
language sql stable
as $$
  select
    id,
    content,
    document_id,
    1 - (embedding <=> query_embedding) as similarity
  from chunks
  order by embedding <=> query_embedding
  limit match_count;
$$;