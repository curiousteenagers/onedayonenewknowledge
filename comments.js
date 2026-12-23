import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://exlpupbkybmsxhcbjpwu.supabase.co';
const SUPABASE_KEY = 'sb_publishable_G066gPFUJ-Oa0f-Yavep5w_Pmlg33DQ';

const PAGE_SLUG = location.pathname.split('/').pop() || 'index.html';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const form = document.querySelector('.comment-form');
const list = document.querySelector('.comments-list');

async function cargarComentarios() {
  if (!list) return;

  const { data, error } = await supabase
    .from('comentarios')
    .select('id, created_at, author, content')
    .eq('page_slug', PAGE_SLUG)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error cargando comentarios:', error);
    return;
  }

  list.innerHTML = '';
  for (const c of data || []) {
    const article = document.createElement('article');
    const strong = document.createElement('strong');
    const p = document.createElement('p');

    strong.textContent = c.author || 'Anonymous';
    p.textContent = c.content || '';

    article.appendChild(strong);
    article.appendChild(p);
    list.appendChild(article);
  }
}

form?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const author = form.querySelector('[name="name"]')?.value.trim();
  const email = form.querySelector('[name="email"]')?.value.trim() || null;
  const content = form.querySelector('[name="comment"]')?.value.trim();

  if (!author || !content) return;

  const { error } = await supabase
    .from('comentarios')
    .insert({ author, email, content, page_slug: PAGE_SLUG });

  if (error) {
    console.error('Error guardando comentario:', error);
    return;
  }

  form.reset();
  cargarComentarios();
});

cargarComentarios();
