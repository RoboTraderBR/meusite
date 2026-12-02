import rss from '@astrojs/rss';

export async function GET(context) {
  return rss({
    title: 'Aulas de IA - Blog',
    description: 'Artigos, tutoriais e novidades sobre Inteligência Artificial, automação com LLMs e cursos práticos de IA',
    site: context.site,
    items: [],
    customData: `<language>pt-BR</language>`,
  });
}