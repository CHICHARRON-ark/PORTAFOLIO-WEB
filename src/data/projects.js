export const projects = [
  {
    id: 'econopharma-system',
    title: 'ECONOPHARMA SYSTEM',
    shortDescription: 'Gestión e inventario en tiempo real para Econopharma.',
    longDescription:
      'Plataforma centralizada de gestión e información para la sucursal Econopharma. Integra un módulo dinámico de inventarios para el control y auditoría de stock en tiempo real, junto con una interfaz optimizada dedicada a la difusión de servicios médicos, localización y atención al usuario.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'MySQL'],
    accentColor: '#f5c518',
    logo: new URL('../assets/icono farmacia.png', import.meta.url).href,
    links: {
      repo: 'https://github.com/CHICHARRON-ark/ECONOPHARMA-SYSTEM',
      demo: 'https://tinyurl.com/yw52zsj4',
    },
  },
]

export function getProjectById(id) {
  return projects.find((project) => project.id === id) ?? null
}
