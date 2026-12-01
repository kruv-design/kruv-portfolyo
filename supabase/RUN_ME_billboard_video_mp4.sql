-- Billboard Canada — galeri_1 embed yerine doğrudan MP4 (Safari / mobil oynatıcı)
update public.projects
set
  galeri_1 = 'https://res.cloudinary.com/di0qbhh46/video/upload/q_auto,f_mp4,vc_h264,w_1920,c_limit/KRUVxBILLBOARD_xp3gp8',
  updated_at = now()
where slug = 'billboardca';