-- Kruv Instagram handle → kruvmedya
update public.site_settings
set
  "instagramUrl" = 'https://www.instagram.com/kruvmedya/',
  updated_at = now()
where id = 1
  and (
    "instagramUrl" = ''
    or "instagramUrl" ilike '%kruvsocial%'
    or "instagramUrl" ilike '%instagram.com/kruv/%'
    or "instagramUrl" ilike '%instagram.com/kruv"'
  );