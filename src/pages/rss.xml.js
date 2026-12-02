import rss from '@astrojs/rss';

export async function GET(context) {
  return rss({
    title: 'Aulas de IA - Blog',
    description: 'Artigos, tutoriais e novidades sobre Inteligência Artificial, Machine Learning e Deep Learning',
    site: context.site,
    items: [],
    customData: `<language>pt-BR</language>`,
  });
}