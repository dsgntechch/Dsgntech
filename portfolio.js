/* DSGNTECH — portfólio partilhado (index.html + projeto.html)
   Os projetos vêm de projetos.json (editado pelo painel Pages CMS). */
window.PF = (() => {
  const CATS = [
    { pt: 'Identidade Visual', en: 'Visual Identity' },
    { pt: 'Design Gráfico',    en: 'Graphic Design' },
    { pt: 'Redes Sociais',     en: 'Social Media' },
    { pt: 'Web Design',        en: 'Web Design' },
    { pt: 'Vídeo & Motion',    en: 'Video & Motion' },
    { pt: 'IT Support',        en: 'IT Support' }
  ];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  // "/portfolio/x.jpg" -> "portfolio/x.jpg" (funciona no domínio e em subpastas)
  const src = p => (p ? String(p).trim().replace(/^\.?\//, '') : '');
  const cat = (name, l) => { const c = CATS.find(c => c.pt === name); return c ? c[l] : (name || ''); };
  const yt = u => { const m = String(u || '').match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([\w-]{11})/); return m ? m[1] : ''; };
  // texto no idioma escolhido (campos *_en são opcionais)
  const t = (p, k, l) => (l === 'en' && p[k + '_en'] ? p[k + '_en'] : (p[k] || ''));
  const load = () => fetch('projetos.json', { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(d => {
      // o último projeto adicionado no painel aparece primeiro
      const list = (Array.isArray(d) ? d : (d.projetos || [])).filter(p => p && p.titulo).slice().reverse();
      const seen = {};
      list.forEach(p => {
        let s = slug(p.titulo) || 'projeto';
        if (seen[s]) s += '-' + (++seen[s]); else seen[s] = 1;
        p.id = s;
        const gal = Array.isArray(p.galeria) ? p.galeria : (p.galeria ? [p.galeria] : []);
        p.fotos = [...new Set([p.capa, ...gal].map(src).filter(Boolean))];
        p.ano = p.ano == null ? '' : String(p.ano);
      });
      return list;
    });
  return { CATS, esc, slug, src, cat, yt, t, load };
})();
