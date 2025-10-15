import ProductCard from "./ProductCard";

export default function ProductsGrid({ products = [] }) {
  const GRID = { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap:'16px' };
  return (
    <div style={GRID}>
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
