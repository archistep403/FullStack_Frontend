import { useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductGrid from '../components/ProductGrid';
import { CATEGORIAS, categoriaNombre } from '../lib/categorias';

export default function Productos() {
  const { products } = useStore();
  const [params, setParams] = useSearchParams();
  const pedida = params.get('categoria') || '';
  const categoria = CATEGORIAS.some(c => c.id === pedida) ? pedida : '';
  const visibles = categoria ? products.filter(p => p.categoria === categoria) : products;
  const elegir = id => setParams(id ? { categoria: id } : {});

  return (
    <section className="products">
      <div className="container">
        <h2 className="section-title">{categoria ? categoriaNombre(categoria) : 'Todos los productos'}</h2>
        <div className="cat-filter" role="group" aria-label="Filtrar por categoría">
          <button type="button" className={`chip${categoria === '' ? ' active' : ''}`} onClick={() => elegir('')}>
            Todas
          </button>
          {CATEGORIAS.map(c => (
            <button
              type="button"
              key={c.id}
              className={`chip${categoria === c.id ? ' active' : ''}`}
              onClick={() => elegir(c.id)}
            >
              {c.nombre}
            </button>
          ))}
        </div>
        {categoria && products.length > 0 && visibles.length === 0 ? (
          <p className="carrito-vacio">
            Aún no hay productos en esta categoría.{' '}
            <button type="button" className="btn-link" onClick={() => elegir('')}>Ver todos</button>
          </p>
        ) : (
          <ProductGrid products={visibles} />
        )}
      </div>
    </section>
  );
}
