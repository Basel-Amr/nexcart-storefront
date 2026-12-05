import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  RefreshCw,
  PackageSearch,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import { useProducts } from "../../hooks/useProducts";
import { MESSAGES } from "../../constants/messages";
import ProductGrid from "../../components/shop/products/ProductGrid";

const ShopPage = () => {
  const [searchParams] = useSearchParams();

  // Read the selected category from the URL.
  const selectedCategory = searchParams.get("category")?.trim() || "";

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  // Debounce product search.
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [searchInput]);

  // Reset pagination whenever the selected category changes.
  useEffect(() => {
    setPage(1);
  }, [selectedCategory]);

  // Fetch products using the URL category and other filters.
  const { products, pagination, isLoading, error, refetch } = useProducts({
    search: debouncedSearch,
    category: selectedCategory,
    sort,
    page,
    limit: 12,
  });

  const clearSearch = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setPage(1);
  };

  const formattedCategory = selectedCategory
    ? selectedCategory
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "";

  return (
    <main className="min-h-screen bg-[var(--nc-bg-primary)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Shop Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-6 py-10 sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[var(--nc-primary)]/10 blur-3xl" />

          <div className="relative max-w-2xl">
            <p className="text-[11px] font-black uppercase tracking-[.24em] text-[var(--nc-primary)]">
              Discover your next favorite
            </p>

            <h1 className="mt-3 text-3xl font-black tracking-tight text-[var(--nc-text-primary)] sm:text-5xl">
              Explore our{" "}
              <span className="text-[var(--nc-primary)]">collection.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--nc-text-secondary)] sm:text-base">
              Discover quality products, carefully selected for your everyday
              needs.
            </p>
          </div>

          <PackageSearch
            className="pointer-events-none absolute bottom-5 right-8 hidden text-[var(--nc-primary)]/10 sm:block"
            size={150}
            strokeWidth={1}
          />
        </section>

        {/* Search and Sorting */}
        <section className="mt-7 flex flex-col gap-4 rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-h-12 flex-1 items-center gap-3 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-primary)] px-4 transition focus-within:border-[var(--nc-primary)] focus-within:ring-2 focus-within:ring-[var(--nc-primary)]/10">
            <Search
              size={18}
              className="shrink-0 text-[var(--nc-text-muted)]"
            />

            <input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search products by name..."
              aria-label="Search products"
              className="min-w-0 flex-1 bg-transparent text-sm text-[var(--nc-text-primary)] outline-none placeholder:text-[var(--nc-text-muted)]"
            />

            {searchInput && (
              <button
                type="button"
                onClick={clearSearch}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--nc-text-muted)] transition hover:text-[var(--nc-primary)]"
              >
                <X size={14} />
                Clear
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--nc-text-secondary)]">
              <SlidersHorizontal
                size={16}
                className="text-[var(--nc-primary)]"
              />
              {pagination.totalProducts} products
            </div>

            <select
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setPage(1);
              }}
              aria-label="Sort products"
              className="min-h-11 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-primary)] px-3 text-sm font-semibold text-[var(--nc-text-primary)] outline-none focus:border-[var(--nc-primary)]"
            >
              <option value="">Default sorting</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </section>

        {/* Products */}
        <section className="mt-9">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-black text-[var(--nc-text-primary)] sm:text-2xl">
                {debouncedSearch
                  ? "Search results"
                  : formattedCategory
                    ? formattedCategory
                    : "All products"}
              </h2>

              <p className="mt-1 text-sm text-[var(--nc-text-secondary)]">
                {debouncedSearch
                  ? `Results for "${debouncedSearch}"`
                  : formattedCategory
                    ? `Explore our ${formattedCategory} collection.`
                    : "Find the right product for you."}
              </p>
            </div>

            {debouncedSearch && (
              <button
                type="button"
                onClick={clearSearch}
                className="text-xs font-bold text-[var(--nc-primary)] hover:underline"
              >
                Clear search
              </button>
            )}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {Array.from({ length: 8 }, (_, index) => (
                <div
                  key={index}
                  className="animate-pulse overflow-hidden rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-3"
                >
                  <div className="aspect-[4/3] rounded-xl bg-[var(--nc-bg-secondary)]" />
                  <div className="mt-5 h-4 w-2/3 rounded bg-[var(--nc-bg-secondary)]" />
                  <div className="mt-3 h-3 w-1/3 rounded bg-[var(--nc-bg-secondary)]" />
                  <div className="mt-6 h-11 rounded-xl bg-[var(--nc-bg-secondary)]" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 px-5 py-12 text-center">
              <RefreshCw size={32} className="mx-auto text-rose-500" />

              <h3 className="mt-4 text-lg font-bold text-[var(--nc-text-primary)]">
                Something went wrong
              </h3>

              <p className="mt-2 text-sm text-[var(--nc-text-secondary)]">
                {error || MESSAGES.PRODUCT.LOAD_FAILED}
              </p>

              <button
                type="button"
                onClick={refetch}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--nc-primary)] px-4 py-2.5 text-sm font-bold text-white"
              >
                <RefreshCw size={15} />
                Try again
              </button>
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-5 py-14 text-center">
              <PackageSearch
                size={38}
                className="mx-auto text-[var(--nc-text-muted)]"
              />

              <h3 className="mt-4 text-lg font-bold text-[var(--nc-text-primary)]">
                {debouncedSearch
                  ? "No products found"
                  : selectedCategory
                    ? "No products in this category"
                    : "No products available"}
              </h3>

              <p className="mt-2 text-sm text-[var(--nc-text-secondary)]">
                {debouncedSearch
                  ? MESSAGES.PRODUCT.NO_SEARCH_RESULTS
                  : MESSAGES.PRODUCT.EMPTY}
              </p>

              {debouncedSearch && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="mt-4 text-sm font-bold text-[var(--nc-primary)] hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <>
              <ProductGrid products={products} />

              {pagination.totalPages > 1 && (
                <div className="mt-9 flex items-center justify-center gap-5">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((value) => value - 1)}
                    aria-label="Previous page"
                    className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--nc-border)] text-[var(--nc-text-primary)] transition hover:border-[var(--nc-primary)] hover:text-[var(--nc-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <p className="text-sm text-[var(--nc-text-secondary)]">
                    Page{" "}
                    <strong className="text-[var(--nc-text-primary)]">
                      {pagination.currentPage}
                    </strong>{" "}
                    of{" "}
                    <strong className="text-[var(--nc-text-primary)]">
                      {pagination.totalPages}
                    </strong>
                  </p>

                  <button
                    type="button"
                    disabled={page >= pagination.totalPages}
                    onClick={() => setPage((value) => value + 1)}
                    aria-label="Next page"
                    className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--nc-border)] text-[var(--nc-text-primary)] transition hover:border-[var(--nc-primary)] hover:text-[var(--nc-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
};

export default ShopPage;
