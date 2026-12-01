-- Kruv Instagram: @kruvmedya
update public.site_settings
set
  "instagramUrl" = 'https://www.instagram.com/kruvmedya/',
  updated_at = now()
where id = 1;