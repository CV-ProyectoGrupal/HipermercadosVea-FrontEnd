import {
  CategoryDefinition,
  DepartmentCard,
  HeroBanner,
  NavCategory,
} from '../models/plaza-vea.model';

export const MOCK_NAV_CATEGORIES: NavCategory[] = [
  { id: 'super', slug: 'supermercado', name: 'Supermercado' },
  { id: 'electro', slug: 'electro-y-hogar', name: 'Electro y Hogar' },
  { id: 'deportes', slug: 'deportes', name: 'Deportes' },
  { id: 'tecnologia', slug: 'tecnologia', name: 'Tecnología' },
  { id: 'hogar', slug: 'hogar', name: 'Hogar y Muebles' },
  { id: 'moda', slug: 'moda', name: 'Moda y Calzado' },
  { id: 'belleza', slug: 'belleza', name: 'Belleza y Cuidado Personal' },
  { id: 'bebe', slug: 'mundo-infantil', name: 'Mundo Infantil y Juguetes' },
  { id: 'mascotas', slug: 'mascotas', name: 'Mascotas' },
  { id: 'ofertas', slug: 'ofertas', name: '¡Precios Bajos Siempre!', badge: 'OFERTAS' },
];

export const MOCK_CATEGORIES: CategoryDefinition[] = [
  {
    slug: 'supermercado',
    name: 'Supermercado',
    storeType: 'supermercado',
    subcategories: [
      { slug: 'abarrotes', name: 'Abarrotes' },
      { slug: 'lacteos-y-huevos', name: 'Lácteos y Huevos' },
      { slug: 'bebidas', name: 'Bebidas' },
      { slug: 'panaderia-y-pasteleria', name: 'Panadería y Pastelería' },
    ],
  },
  {
    slug: 'electro-y-hogar',
    name: 'Electro y Hogar',
    storeType: 'electrohogar',
    subcategories: [
      { slug: 'televisores', name: 'Televisores' },
      { slug: 'refrigeracion', name: 'Refrigeración' },
      { slug: 'pequenos-electrodomesticos', name: 'Pequeños Electrodomésticos' },
      { slug: 'computo', name: 'Cómputo' },
    ],
  },
  {
    slug: 'deportes',
    name: 'Deportes',
    storeType: 'electrohogar',
    subcategories: [
      { slug: 'entrenamiento-y-fitness', name: 'Entrenamiento y Fitness' },
      { slug: 'bicicletas-y-scooters', name: 'Bicicletas y Scooters' },
      { slug: 'camping-y-aire-libre', name: 'Camping y Aire Libre' },
    ],
  },
  {
    slug: 'tecnologia',
    name: 'Tecnología',
    storeType: 'electrohogar',
    subcategories: [
      { slug: 'smartphones', name: 'Smartphones' },
      { slug: 'laptops', name: 'Laptops' },
      { slug: 'audio', name: 'Audio' },
    ],
  },
  {
    slug: 'hogar',
    name: 'Hogar y Muebles',
    storeType: 'electrohogar',
    subcategories: [
      { slug: 'muebles', name: 'Muebles' },
      { slug: 'dormitorio', name: 'Dormitorio' },
      { slug: 'cocina-y-menaje', name: 'Cocina y Menaje' },
    ],
  },
  {
    slug: 'moda',
    name: 'Moda y Calzado',
    storeType: 'electrohogar',
    subcategories: [
      { slug: 'hombre', name: 'Hombre' },
      { slug: 'mujer', name: 'Mujer' },
    ],
  },
  {
    slug: 'belleza',
    name: 'Belleza y Cuidado Personal',
    storeType: 'electrohogar',
    subcategories: [
      { slug: 'cuidado-de-la-piel', name: 'Cuidado de la Piel' },
      { slug: 'perfumes', name: 'Perfumes' },
    ],
  },
  {
    slug: 'mundo-infantil',
    name: 'Mundo Infantil y Juguetes',
    storeType: 'electrohogar',
    subcategories: [
      { slug: 'juguetes', name: 'Juguetes' },
      { slug: 'panales-y-bebe', name: 'Pañales y Bebé' },
    ],
  },
  {
    slug: 'mascotas',
    name: 'Mascotas',
    storeType: 'electrohogar',
    subcategories: [
      { slug: 'perros', name: 'Perros' },
      { slug: 'gatos', name: 'Gatos' },
    ],
  },
  {
    slug: 'ofertas',
    name: 'Ofertas',
    storeType: 'electrohogar',
    subcategories: [{ slug: 'flash', name: 'PlazaVea Hoy' }],
  },
];

export const MOCK_HERO_BANNERS: HeroBanner[] = [
  {
    id: 'b1',
    title: 'Banner principal 1',
    imageUrl:
      'https://plazavea.vteximg.com.br/arquivos/HP-BANNER-PRINCIPAL-F-D-03DIC-2026-D.webp?v=639319259391230000',
  },
  {
    id: 'b2',
    title: 'Banner principal 2',
    imageUrl:
      'https://plazavea.vteximg.com.br/arquivos/HP-BANNER-PRINCIPAL-NF-D-03DIC-2026-A-1.webp?v=639319107564530000',
  },
];

export const MOCK_DEPARTMENTS: DepartmentCard[] = [
  {
    id: 'supermercado',
    title: 'Supermercado',
    description:
      'Los mejores precios en tus marcas favoritas de abarrotes, lácteos, carnes, frutas y verduras.',
    buttonText: 'Ingresar',
    imageUrl:
      'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80',
    tags: ['Abarrotes', 'Carnes y Aves', 'Frutas y Verduras', 'Lácteos'],
  },
  {
    id: 'electro',
    title: 'Electro, hogar y más',
    description:
      'Renueva tu hogar con lo último en tecnología, refrigeración, televisores, muebles y decoración.',
    buttonText: 'Ingresar',
    imageUrl:
      'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80',
    tags: ['Televisores', 'Refrigeración', 'Laptops', 'Pequeños Electro'],
  },
];

export const MOCK_CATEGORY_CAROUSEL = [
  {
    title: 'Climatización',
    subtitle: 'Aires y ventiladores',
    imageUrl:
      'https://images.unsplash.com/photo-1614633833026-06203511433f?auto=format&fit=crop&w=350&q=80',
  },
  {
    title: 'Cenas Navideñas',
    subtitle: 'Pavos, jamones y dulces',
    imageUrl:
      'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=350&q=80',
  },
  {
    title: 'Mundo Juguetes',
    subtitle: 'Muñecas, pistas y más',
    imageUrl:
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=350&q=80',
  },
  {
    title: 'Canastas y Licores',
    subtitle: 'Los mejores brindis',
    imageUrl:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=350&q=80',
  },
];

export function findCategoryBySlug(slug: string | null): CategoryDefinition | undefined {
  if (!slug) return undefined;
  return MOCK_CATEGORIES.find((c) => c.slug === slug.toLowerCase());
}
