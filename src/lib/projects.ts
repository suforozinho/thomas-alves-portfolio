import { getCollection } from 'astro:content';

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getFeaturedProjects(limit = 3) {
  return (await getProjects()).filter((p) => p.data.featured).slice(0, limit);
}
