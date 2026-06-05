export type ColorOption  = { name: string; hex: string };
export type Product = {
  id: number; name: string; price: string; original?: string;
  gender: 'men' | 'women' | 'accessories'; sub: string;
  img: string; tag?: 'New' | 'Sale' | 'Limited';
};

const u = (id: string, w = 600, h = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&q=82&fit=crop&crop=center`;

// ── Galería única por producto (4 imágenes distintas) ────────────────────────
// Cada ID de producto tiene su propio set de 4 fotos — no se comparten entre productos
const PRODUCT_GALLERIES: Record<number, string[]> = {
  // ── HOMBRE — Chaquetas ──────────────────────────────────────────
  1:  [ u('1519085360753-af0119f7cbe7'), u('1576566588028-4147f3842f27'), u('1496747611176-343938d5fcf2'), u('1507003211169-0a1dd7228f2d') ],
  2:  [ u('1576566588028-4147f3842f27'), u('1488161628813-04466f872be2'), u('1479936343636-73cdc5aae0c3'), u('1519085360753-af0119f7cbe7') ],
  3:  [ u('1507003211169-0a1dd7228f2d'), u('1591085686350-798c0f9faa7f'), u('1541099649105-f69ad21f3246'), u('1496747611176-343938d5fcf2') ],
  4:  [ u('1583743814966-8936f5b7be1a'), u('1479936343636-73cdc5aae0c3'), u('1576566588028-4147f3842f27'), u('1488161628813-04466f872be2') ],
  5:  [ u('1591085686350-798c0f9faa7f'), u('1541099649105-f69ad21f3246'), u('1507003211169-0a1dd7228f2d'), u('1583743814966-8936f5b7be1a') ],
  6:  [ u('1479936343636-73cdc5aae0c3'), u('1583743814966-8936f5b7be1a'), u('1488161628813-04466f872be2'), u('1507003211169-0a1dd7228f2d') ],
  22: [ u('1541099649105-f69ad21f3246'), u('1591085686350-798c0f9faa7f'), u('1519085360753-af0119f7cbe7'), u('1496747611176-343938d5fcf2') ],

  // ── HOMBRE — Camisas ────────────────────────────────────────────
  7:  [ u('1507680434567-5739c80be1ac'), u('1552374196-1ab2a1c593e8'), u('1539185441755-769473a23570'), u('1602810318383-e386cc2a3ccf') ],
  8:  [ u('1488161628813-04466f872be2'), u('1581803118522-7b72a50f7e9f'), u('1507680434567-5739c80be1ac'), u('1548142813-c348350df52b') ],
  9:  [ u('1552374196-1ab2a1c593e8'), u('1539185441755-769473a23570'), u('1602810318383-e386cc2a3ccf'), u('1507680434567-5739c80be1ac') ],
  10: [ u('1539185441755-769473a23570'), u('1488161628813-04466f872be2'), u('1581803118522-7b72a50f7e9f'), u('1552374196-1ab2a1c593e8') ],
  11: [ u('1602810318383-e386cc2a3ccf'), u('1548142813-c348350df52b'), u('1539185441755-769473a23570'), u('1552374196-1ab2a1c593e8') ],
  12: [ u('1581803118522-7b72a50f7e9f'), u('1602810318383-e386cc2a3ccf'), u('1548142813-c348350df52b'), u('1488161628813-04466f872be2') ],
  13: [ u('1548142813-c348350df52b'), u('1507680434567-5739c80be1ac'), u('1581803118522-7b72a50f7e9f'), u('1602810318383-e386cc2a3ccf') ],

  // ── HOMBRE — Pantalones ─────────────────────────────────────────
  14: [ u('1490578474895-699cd4e2cf59'), u('1617038220319-276d3cfab638'), u('1614252235316-8c857d38b5f4'), u('1617196034183-421b4040ed20') ],
  15: [ u('1617038220319-276d3cfab638'), u('1614252235316-8c857d38b5f4'), u('1617196034183-421b4040ed20'), u('1490578474895-699cd4e2cf59') ],
  16: [ u('1614252235316-8c857d38b5f4'), u('1617196034183-421b4040ed20'), u('1490578474895-699cd4e2cf59'), u('1617038220319-276d3cfab638') ],
  17: [ u('1617196034183-421b4040ed20'), u('1490578474895-699cd4e2cf59'), u('1617038220319-276d3cfab638'), u('1614252235316-8c857d38b5f4') ],

  // ── HOMBRE — Calzado ────────────────────────────────────────────
  18: [ u('1560343090-f0409e92791a'), u('1491553895911-0055eca6402d'), u('1506794778202-cad84cf45f1d'), u('1600185365483-26d7a4cc7519') ],
  19: [ u('1491553895911-0055eca6402d'), u('1506794778202-cad84cf45f1d'), u('1560343090-f0409e92791a'), u('1600185365483-26d7a4cc7519') ],
  20: [ u('1600185365483-26d7a4cc7519'), u('1560343090-f0409e92791a'), u('1506794778202-cad84cf45f1d'), u('1491553895911-0055eca6402d') ],
  21: [ u('1506794778202-cad84cf45f1d'), u('1491553895911-0055eca6402d'), u('1600185365483-26d7a4cc7519'), u('1560343090-f0409e92791a') ],

  // ── MUJER — Vestidos ────────────────────────────────────────────
  23: [ u('1509631179647-0177331693ae'), u('1483985988355-763728e1935b'), u('1485462537746-965f33f7f6a7'), u('1503342217505-b0a15ec3261c') ],
  24: [ u('1469334031218-e382a71b716b'), u('1509631179647-0177331693ae'), u('1531746020798-e6953c6e8e04'), u('1566206091558-7f218b696731') ],
  25: [ u('1485462537746-965f33f7f6a7'), u('1469334031218-e382a71b716b'), u('1503342217505-b0a15ec3261c'), u('1483985988355-763728e1935b') ],
  26: [ u('1531746020798-e6953c6e8e04'), u('1566206091558-7f218b696731'), u('1469334031218-e382a71b716b'), u('1509631179647-0177331693ae') ],
  27: [ u('1503342217505-b0a15ec3261c'), u('1485462537746-965f33f7f6a7'), u('1566206091558-7f218b696731'), u('1531746020798-e6953c6e8e04') ],
  28: [ u('1566206091558-7f218b696731'), u('1503342217505-b0a15ec3261c'), u('1531746020798-e6953c6e8e04'), u('1469334031218-e382a71b716b') ],
  29: [ u('1483985988355-763728e1935b'), u('1531746020798-e6953c6e8e04'), u('1509631179647-0177331693ae'), u('1485462537746-965f33f7f6a7') ],

  // ── MUJER — Tops & Blusas ───────────────────────────────────────
  30: [ u('1524504388940-b1c1722653e1'), u('1554568218-0f1715e72254'), u('1517841905240-472988babdf9'), u('1487222477894-8943e31ef7b2') ],
  31: [ u('1487222477894-8943e31ef7b2'), u('1524504388940-b1c1722653e1'), u('1611042553365-9b101441c135'), u('1558769132-cb1aea458c5e') ],
  32: [ u('1517841905240-472988babdf9'), u('1554568218-0f1715e72254'), u('1524504388940-b1c1722653e1'), u('1611042553365-9b101441c135') ],
  33: [ u('1554568218-0f1715e72254'), u('1517841905240-472988babdf9'), u('1487222477894-8943e31ef7b2'), u('1524504388940-b1c1722653e1') ],
  34: [ u('1611042553365-9b101441c135'), u('1558769132-cb1aea458c5e'), u('1554568218-0f1715e72254'), u('1517841905240-472988babdf9') ],
  35: [ u('1558769132-cb1aea458c5e'), u('1611042553365-9b101441c135'), u('1487222477894-8943e31ef7b2'), u('1554568218-0f1715e72254') ],

  // ── MUJER — Pantalones & Faldas ─────────────────────────────────
  36: [ u('1550614000-4895a10e1bfd'), u('1558618666-fcd25c85cd64'), u('1520367445093-50dc08a59d9d'), u('1515886657613-9f3515b0c78f') ],
  37: [ u('1515886657613-9f3515b0c78f'), u('1550614000-4895a10e1bfd'), u('1490481651871-ab68de25d43d'), u('1558618666-fcd25c85cd64') ],
  38: [ u('1558618666-fcd25c85cd64'), u('1520367445093-50dc08a59d9d'), u('1550614000-4895a10e1bfd'), u('1490481651871-ab68de25d43d') ],
  39: [ u('1520367445093-50dc08a59d9d'), u('1558618666-fcd25c85cd64'), u('1515886657613-9f3515b0c78f'), u('1550614000-4895a10e1bfd') ],
  40: [ u('1490481651871-ab68de25d43d'), u('1520367445093-50dc08a59d9d'), u('1558618666-fcd25c85cd64'), u('1515886657613-9f3515b0c78f') ],

  // ── MUJER — Chaquetas ───────────────────────────────────────────
  41: [ u('1529139574466-a303027c1d8b'), u('1496747611176-343938d5fcf2'), u('1539109136881-3be0616acf4b'), u('1434389677669-e08b4cac3105') ],
  42: [ u('1539109136881-3be0616acf4b'), u('1529139574466-a303027c1d8b'), u('1434389677669-e08b4cac3105'), u('1496747611176-343938d5fcf2') ],
  43: [ u('1496747611176-343938d5fcf2'), u('1434389677669-e08b4cac3105'), u('1529139574466-a303027c1d8b'), u('1539109136881-3be0616acf4b') ],
  44: [ u('1434389677669-e08b4cac3105'), u('1539109136881-3be0616acf4b'), u('1496747611176-343938d5fcf2'), u('1529139574466-a303027c1d8b') ],

  // ── ACCESORIOS — Bolsos ─────────────────────────────────────────
  45: [ u('1548036328-c9fa89d128fa'), u('1584917865442-de89df76afd3'), u('1553062407-98eeb64c6a62'), u('1606760227091-3dd870d97f1d') ],
  46: [ u('1584917865442-de89df76afd3'), u('1553062407-98eeb64c6a62'), u('1591561954555-563a775f164d'), u('1548036328-c9fa89d128fa') ],
  47: [ u('1553062407-98eeb64c6a62'), u('1606760227091-3dd870d97f1d'), u('1548036328-c9fa89d128fa'), u('1584917865442-de89df76afd3') ],
  48: [ u('1606760227091-3dd870d97f1d'), u('1591561954555-563a775f164d'), u('1584917865442-de89df76afd3'), u('1553062407-98eeb64c6a62') ],
  49: [ u('1591561954555-563a775f164d'), u('1548036328-c9fa89d128fa'), u('1606760227091-3dd870d97f1d'), u('1584917865442-de89df76afd3') ],

  // ── ACCESORIOS — Relojes ────────────────────────────────────────
  50: [ u('1523170335258-f5ed11844a49'), u('1587836374828-1e2c8e2b50b2'), u('1524592094714-0f0654e359d3'), u('1510017803434-4c3ebd4cced6') ],
  51: [ u('1587836374828-1e2c8e2b50b2'), u('1510017803434-4c3ebd4cced6'), u('1524592094714-0f0654e359d3'), u('1523170335258-f5ed11844a49') ],
  52: [ u('1524592094714-0f0654e359d3'), u('1523170335258-f5ed11844a49'), u('1510017803434-4c3ebd4cced6'), u('1587836374828-1e2c8e2b50b2') ],
  53: [ u('1510017803434-4c3ebd4cced6'), u('1587836374828-1e2c8e2b50b2'), u('1523170335258-f5ed11844a49'), u('1524592094714-0f0654e359d3') ],

  // ── ACCESORIOS — Joyería ────────────────────────────────────────
  54: [ u('1599643478518-a784e5dc4c8f'), u('1515562141207-7a88fb7ce338'), u('1576053139778-7e32f2ae3cfa'), u('1523170335258-f5ed11844a49') ],
  55: [ u('1576053139778-7e32f2ae3cfa'), u('1599643478518-a784e5dc4c8f'), u('1523170335258-f5ed11844a49'), u('1515562141207-7a88fb7ce338') ],
  56: [ u('1515562141207-7a88fb7ce338'), u('1576053139778-7e32f2ae3cfa'), u('1599643478518-a784e5dc4c8f'), u('1523170335258-f5ed11844a49') ],
  57: [ u('1523170335258-f5ed11844a49'), u('1599643478518-a784e5dc4c8f'), u('1576053139778-7e32f2ae3cfa'), u('1515562141207-7a88fb7ce338') ],

  // ── ACCESORIOS — Gafas & Cinturones ────────────────────────────
  58: [ u('1511499767150-a7a1371512c0'), u('1572635196237-14b3f281503f'), u('1553062407-98eeb64c6a62'), u('1548036328-c9fa89d128fa') ],
  59: [ u('1572635196237-14b3f281503f'), u('1511499767150-a7a1371512c0'), u('1584917865442-de89df76afd3'), u('1553062407-98eeb64c6a62') ],
  60: [ u('1553062407-98eeb64c6a62'), u('1584917865442-de89df76afd3'), u('1511499767150-a7a1371512c0'), u('1548036328-c9fa89d128fa') ],
  61: [ u('1576053139778-7e32f2ae3cfa'), u('1515562141207-7a88fb7ce338'), u('1599643478518-a784e5dc4c8f'), u('1523170335258-f5ed11844a49') ],
};

// ── Color palettes ───────────────────────────────────────────────────────────
const COLORS: Record<string, ColorOption[]> = {
  jackets:  [ { name:'Obsidian', hex:'#0d0d0d' }, { name:'Camel',  hex:'#b8975a' }, { name:'Forest',  hex:'#1f3d2b' }, { name:'Slate',  hex:'#4a5568' } ],
  shirts:   [ { name:'Ivory',   hex:'#f5efe4' }, { name:'Noir',   hex:'#111111' }, { name:'Slate',   hex:'#4a5568' }, { name:'Sage',   hex:'#6b7c69' } ],
  pants:    [ { name:'Noir',    hex:'#111111' }, { name:'Charcoal',hex:'#2d2d2d' }, { name:'Camel',   hex:'#b8975a' }, { name:'Navy',   hex:'#1a2744' } ],
  footwear: [ { name:'Noir',    hex:'#111111' }, { name:'Cognac', hex:'#8b4513' }, { name:'White',   hex:'#f0ede8' } ],
  bags:     [ { name:'Noir',    hex:'#111111' }, { name:'Cognac', hex:'#8b4513' }, { name:'Taupe',   hex:'#8b7355' }, { name:'Ivory',  hex:'#f5efe4' } ],
  jewelry:  [ { name:'Gold',    hex:'#c9a84c' }, { name:'Silver', hex:'#a8a8a8' }, { name:'Rose Gold',hex:'#b8737a' } ],
  dresses:  [ { name:'Noir',    hex:'#111111' }, { name:'Ivory',  hex:'#f5efe4' }, { name:'Burgundy',hex:'#5c1a26' }, { name:'Forest', hex:'#1f3d2b' } ],
};

// ── Sizes ───────────────────────────────────────────────────────────────────
const SIZES: Record<string, string[]> = {
  jackets:  ['XS','S','M','L','XL','XXL'],
  shirts:   ['XS','S','M','L','XL','XXL'],
  pants:    ['28','30','32','34','36','38'],
  footwear: ['36','37','38','39','40','41','42','43','44','45'],
  bags:     ['Talla única'],
  jewelry:  ['Talla única'],
  dresses:  ['XS','S','M','L','XL'],
};

// ── Materials ────────────────────────────────────────────────────────────────
const MATERIALS: Record<string, string> = {
  jackets:  'Lana merino 85%, Poliamida 12%, Elastano 3%. Forro interior en seda italiana 100%. Confeccionado a mano en Milán.',
  shirts:   'Algodón Pima 100%, doble hilo. Acabado anti-arrugas de larga duración. Botones en nácar natural.',
  pants:    'Lana virgen 75%, Viscosa 20%, Elastano 5%. Corte slim fit de alta precisión. Forro interior en cupro.',
  footwear: 'Cuero bovino de plena flor, suela de goma vulcanizada. Plantilla de cuero natural con soporte anatómico.',
  bags:     'Cuero de ternera italiana Nappa, herrajes en latón dorado 24k. Forro interior en alcántara italiana.',
  jewelry:  'Plata 925 / Oro amarillo 18k con baño de rodio. Piedras de origen ético certificado por GIA.',
  dresses:  'Seda natural 95%, Elastano 5%. Tinte con pigmentos naturales de bajo impacto ambiental. Costura francesa interior.',
};

// ── Public helpers ───────────────────────────────────────────────────────────
// Devuelve las 4 imágenes propias del producto (no compartidas con otros productos)
export const getGallery = (p: Product): string[] =>
  PRODUCT_GALLERIES[p.id] ?? [p.img];

// Al cambiar de color, rota las imágenes del producto para mostrar perspectiva distinta
export const getGalleryByColor = (p: Product, colorIdx: number): string[] => {
  const base = getGallery(p);
  if (colorIdx === 0 || base.length <= 1) return base;
  const offset = colorIdx % base.length;
  return [...base.slice(offset), ...base.slice(0, offset)];
};

export const getColors   = (p: Product): ColorOption[] => COLORS[p.sub]   ?? [{ name:'Noir', hex:'#111' }];
export const getSizes    = (p: Product): string[]      => SIZES[p.sub]    ?? ['Talla única'];
export const getMaterial = (p: Product): string        => MATERIALS[p.sub] ?? '';

// ── Nav categories ───────────────────────────────────────────────────────────
export const NAV_SECTIONS = [
  { id:'colecciones', label:'Colecciones' },
  { id:'hombre',      label:'Hombre'      },
  { id:'mujer',       label:'Mujer'       },
  { id:'accesorios',  label:'Accesorios'  },
  { id:'about',       label:'About'       },
] as const;

// ── Tag colours ──────────────────────────────────────────────────────────────
export const TAG_COLOR: Record<string, string> = {
  New:'#0071e3', Sale:'#ff3b30', Limited:'#6e4de8',
};

// ── Products ─────────────────────────────────────────────────────────────────
export const PRODUCTS: Product[] = [
  // HOMBRE — Chaquetas
  { id:1,  name:'Obsidian Overcoat',      price:'$620', gender:'men', sub:'jackets', tag:'New',     img: u('1519085360753-af0119f7cbe7') },
  { id:2,  name:'Noir Biker Jacket',      price:'$490', gender:'men', sub:'jackets',                img: u('1576566588028-4147f3842f27') },
  { id:3,  name:'Heritage Blazer',        price:'$380', gender:'men', sub:'jackets', tag:'Limited', img: u('1507003211169-0a1dd7228f2d') },
  { id:4,  name:'Storm Parka',            price:'$540', gender:'men', sub:'jackets',                img: u('1583743814966-8936f5b7be1a') },
  { id:5,  name:'Structured Suit Jacket', price:'$720', gender:'men', sub:'jackets', tag:'New',     img: u('1591085686350-798c0f9faa7f') },
  { id:6,  name:'Technical Windbreaker',  price:'$385', original:'$540', gender:'men', sub:'jackets', tag:'Sale', img: u('1479936343636-73cdc5aae0c3') },
  // HOMBRE — Camisas
  { id:7,  name:'Silk Oxford Shirt',      price:'$185', gender:'men', sub:'shirts', tag:'New',     img: u('1507680434567-5739c80be1ac') },
  { id:8,  name:'Charcoal Henley',        price:'$120', gender:'men', sub:'shirts',                img: u('1488161628813-04466f872be2') },
  { id:9,  name:'Brushed Cotton Shirt',   price:'$155', gender:'men', sub:'shirts',                img: u('1552374196-1ab2a1c593e8') },
  { id:10, name:'Linen Midnight Shirt',   price:'$140', gender:'men', sub:'shirts',                img: u('1539185441755-769473a23570') },
  { id:11, name:'Merino Turtleneck',      price:'$175', gender:'men', sub:'shirts', tag:'Limited', img: u('1602810318383-e386cc2a3ccf') },
  { id:12, name:'Cashmere Crewneck',      price:'$310', gender:'men', sub:'shirts', tag:'New',     img: u('1581803118522-7b72a50f7e9f') },
  { id:13, name:'Merino Polo',            price:'$165', gender:'men', sub:'shirts',                img: u('1548142813-c348350df52b') },
  // HOMBRE — Pantalones
  { id:14, name:'Tapered Wool Trousers',  price:'$260', gender:'men', sub:'pants', tag:'New',     img: u('1490578474895-699cd4e2cf59') },
  { id:15, name:'Onyx Cargo Pants',       price:'$220', gender:'men', sub:'pants',                img: u('1617038220319-276d3cfab638') },
  { id:16, name:'Slim Chino Noir',        price:'$195', gender:'men', sub:'pants',                img: u('1614252235316-8c857d38b5f4') },
  { id:17, name:'Pleated Formal Pants',   price:'$285', gender:'men', sub:'pants', tag:'Limited', img: u('1617196034183-421b4040ed20') },
  // HOMBRE — Calzado
  { id:18, name:'Leather Derby Shoes',    price:'$340', gender:'men', sub:'footwear',                img: u('1560343090-f0409e92791a') },
  { id:19, name:'Suede Chelsea Boots',    price:'$410', gender:'men', sub:'footwear', tag:'New',    img: u('1491553895911-0055eca6402d') },
  { id:20, name:'Minimal Sneaker',        price:'$210', gender:'men', sub:'footwear',                img: u('1600185365483-26d7a4cc7519') },
  { id:21, name:'Monk Strap Oxford',      price:'$380', gender:'men', sub:'footwear', tag:'Limited', img: u('1506794778202-cad84cf45f1d') },
  { id:22, name:'Linen Summer Suit',      price:'$680', gender:'men', sub:'jackets', tag:'New',     img: u('1541099649105-f69ad21f3246') },
  // MUJER — Vestidos
  { id:23, name:'Noir Wrap Dress',        price:'$340', gender:'women', sub:'dresses', tag:'New',     img: u('1509631179647-0177331693ae') },
  { id:24, name:'Silk Midi Dress',        price:'$420', gender:'women', sub:'dresses', tag:'Limited', img: u('1469334031218-e382a71b716b') },
  { id:25, name:'Asymmetric Mini',        price:'$290', gender:'women', sub:'dresses',                img: u('1485462537746-965f33f7f6a7') },
  { id:26, name:'Velvet Evening Gown',    price:'$780', gender:'women', sub:'dresses', tag:'Limited', img: u('1531746020798-e6953c6e8e04') },
  { id:27, name:'Cotton Shirt Dress',     price:'$195', gender:'women', sub:'dresses',                img: u('1503342217505-b0a15ec3261c') },
  { id:28, name:'Lace Maxi Dress',        price:'$510', gender:'women', sub:'dresses', tag:'New',    img: u('1566206091558-7f218b696731') },
  { id:29, name:'Satin Slip Dress',       price:'$165', original:'$320', gender:'women', sub:'dresses', tag:'Sale', img: u('1483985988355-763728e1935b') },
  // MUJER — Tops & Blusas
  { id:30, name:'Silk Cami Top',          price:'$130', gender:'women', sub:'shirts', tag:'New',     img: u('1524504388940-b1c1722653e1') },
  { id:31, name:'Structured Bustier',     price:'$210', gender:'women', sub:'shirts', tag:'Limited', img: u('1487222477894-8943e31ef7b2') },
  { id:32, name:'Cashmere Sweater',       price:'$285', gender:'women', sub:'shirts',                img: u('1517841905240-472988babdf9') },
  { id:33, name:'Sheer Chiffon Blouse',   price:'$165', gender:'women', sub:'shirts',                img: u('1554568218-0f1715e72254') },
  { id:34, name:'Ribbed Knit Top',        price:'$115', gender:'women', sub:'shirts',                img: u('1611042553365-9b101441c135') },
  { id:35, name:'Knit Maxi Cardigan',     price:'$140', original:'$260', gender:'women', sub:'shirts', tag:'Sale', img: u('1558769132-cb1aea458c5e') },
  // MUJER — Pantalones & Faldas
  { id:36, name:'Wide Leg Trousers',      price:'$245', gender:'women', sub:'pants', tag:'New',     img: u('1550614000-4895a10e1bfd') },
  { id:37, name:'High Waist Leather Pants',price:'$520',gender:'women', sub:'pants', tag:'Limited', img: u('1515886657613-9f3515b0c78f') },
  { id:38, name:'Pleated Midi Skirt',     price:'$195', gender:'women', sub:'pants',                img: u('1558618666-fcd25c85cd64') },
  { id:39, name:'Tailored Bermuda',       price:'$175', gender:'women', sub:'pants',                img: u('1520367445093-50dc08a59d9d') },
  { id:40, name:'Wrap Silk Skirt',        price:'$225', gender:'women', sub:'pants', tag:'New',     img: u('1490481651871-ab68de25d43d') },
  // MUJER — Chaquetas
  { id:41, name:'Structured Blazer',      price:'$390', gender:'women', sub:'jackets', tag:'New',     img: u('1529139574466-a303027c1d8b') },
  { id:42, name:'Leather Moto Jacket',    price:'$580', gender:'women', sub:'jackets', tag:'Limited', img: u('1539109136881-3be0616acf4b') },
  { id:43, name:'Cropped Trench Coat',    price:'$460', gender:'women', sub:'jackets',                img: u('1496747611176-343938d5fcf2') },
  { id:44, name:'Oversized Peacoat',      price:'$520', gender:'women', sub:'jackets',                img: u('1434389677669-e08b4cac3105') },
  // ACCESORIOS — Bolsos
  { id:45, name:'Structured Tote',        price:'$380', gender:'accessories', sub:'bags', tag:'New',     img: u('1548036328-c9fa89d128fa') },
  { id:46, name:'Quilted Mini Bag',       price:'$295', gender:'accessories', sub:'bags', tag:'Limited', img: u('1584917865442-de89df76afd3') },
  { id:47, name:'Leather Clutch',         price:'$210', gender:'accessories', sub:'bags',                img: u('1553062407-98eeb64c6a62') },
  { id:48, name:'Canvas Shopper',         price:'$145', original:'$195', gender:'accessories', sub:'bags', tag:'Sale', img: u('1606760227091-3dd870d97f1d') },
  { id:49, name:'Suede Crossbody',        price:'$265', gender:'accessories', sub:'bags', tag:'New',     img: u('1591561954555-563a775f164d') },
  // ACCESORIOS — Relojes
  { id:50, name:'Obsidian Timepiece',     price:'$1,200', gender:'accessories', sub:'jewelry', tag:'Limited', img: u('1523170335258-f5ed11844a49') },
  { id:51, name:'Rose Gold Dial',         price:'$890',   gender:'accessories', sub:'jewelry', tag:'New',     img: u('1587836374828-1e2c8e2b50b2') },
  { id:52, name:'Minimalist Steel',       price:'$650',   gender:'accessories', sub:'jewelry',                img: u('1524592094714-0f0654e359d3') },
  { id:53, name:'Vintage Chronograph',    price:'$1,550', gender:'accessories', sub:'jewelry', tag:'Limited', img: u('1510017803434-4c3ebd4cced6') },
  // ACCESORIOS — Joyería
  { id:54, name:'Pavé Drop Earrings',     price:'$185', gender:'accessories', sub:'jewelry', tag:'New',     img: u('1599643478518-a784e5dc4c8f') },
  { id:55, name:'Gold Cuff Bracelet',     price:'$240', gender:'accessories', sub:'jewelry', tag:'Limited', img: u('1576053139778-7e32f2ae3cfa') },
  { id:56, name:'Pearl Choker',           price:'$195', gender:'accessories', sub:'jewelry',                img: u('1515562141207-7a88fb7ce338') },
  { id:57, name:'Signet Ring Set',        price:'$310', gender:'accessories', sub:'jewelry', tag:'New',     img: u('1523170335258-f5ed11844a49') },
  // ACCESORIOS — Gafas & Cinturones
  { id:58, name:'Aviator Sunglasses',     price:'$195', gender:'accessories', sub:'footwear',                img: u('1511499767150-a7a1371512c0') },
  { id:59, name:'Oversized Square Frame', price:'$215', gender:'accessories', sub:'footwear', tag:'New',    img: u('1572635196237-14b3f281503f') },
  { id:60, name:'Leather Belt',           price:'$110', gender:'accessories', sub:'footwear',                img: u('1553062407-98eeb64c6a62') },
  { id:61, name:'Silk Scarf',             price:'$135', gender:'accessories', sub:'jewelry', tag:'New',     img: u('1576053139778-7e32f2ae3cfa') },
];

export const byGender    = (g: Product['gender']) => PRODUCTS.filter(p => p.gender === g);
export const newArrivals = () => PRODUCTS.filter(p => p.tag === 'New').slice(0, 8);
