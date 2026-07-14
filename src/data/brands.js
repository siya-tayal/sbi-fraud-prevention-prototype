export const BRANDS = {
  littlebox: {
    key: 'littlebox',
    domain: 'www.littleboxindia.com',
    displayUrl: 'https://www.littleboxindia.com',
    title: 'Littlebox India | Trendy Women’s Fashion & Accessories Online',
    description:
      'Shop the latest in women’s ethnic wear, western wear, and accessories. Free shipping on orders above ₹999. Cash on delivery available.',
    disputeCount: 47,
  },
  ritukumar: {
    key: 'ritukumar',
    domain: 'www.ritukumar.com',
    displayUrl: 'https://www.ritukumar.com',
    title: 'Ritu Kumar | Official Site — Designer Indian Wear & Couture',
    description:
      'Shop the official Ritu Kumar collection — sarees, lehengas, occasion wear and prêt fashion. Trusted designer label since 1966.',
  },
};

export function detectBrand(query) {
  const q = query.trim().toLowerCase();
  if (q.includes('littlebox')) return BRANDS.littlebox;
  if (q.includes('ritukumar') || q.includes('ritu kumar')) return BRANDS.ritukumar;
  return null;
}
