import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useCart } from '@/context/CartContext'
import { formatINR } from '@/utils/currencyFormatter'
import {
  getItemPrice,
  getMenuItemsByCategory,
  menuCategories,
  type MenuCategoryId,
  type MenuItem,
  type MenuSizeOption,
} from '@/data/menuData'
import styles from './Menu.module.scss'

type SortOrder = 'none' | 'low-to-high' | 'high-to-low'

function sortItems(items: MenuItem[], order: SortOrder): MenuItem[] {
  if (order === 'none') return items
  const priceOf = (item: MenuItem) => item.price ?? item.sizeOptions?.[0]?.price ?? Number.POSITIVE_INFINITY
  return [...items].sort((a, b) => (order === 'low-to-high' ? priceOf(a) - priceOf(b) : priceOf(b) - priceOf(a)))
}

function MenuCard({
  item,
  selectedSize,
  onSelectSize,
  onAddToCart,
  justAdded,
}: {
  item: MenuItem
  selectedSize?: MenuSizeOption['label']
  onSelectSize: (itemId: string, size: MenuSizeOption['label']) => void
  onAddToCart: (item: MenuItem) => void
  justAdded: boolean
}) {
  const price = getItemPrice(item, selectedSize)
  const requiresSize = Boolean(item.sizeOptions) && !selectedSize
  const canAdd = item.availability === 'available' && !requiresSize && (price !== undefined || item.priceNote)

  return (
    <div className={styles.card}>
      {item.popular && <span className={styles.badgePopular}>Popular</span>}

      <div className={styles.cardTop}>
        {item.image ? (
          <img src={item.image} alt={item.name} className={styles.cardImage} loading="lazy" />
        ) : (
          <div className={styles.cardImageFallback}>{item.emoji}</div>
        )}
        {price !== undefined ? (
          <p className={styles.price}>{formatINR(price)}</p>
        ) : (
          <p className={styles.priceNote}>{item.priceNote}</p>
        )}
      </div>

      <h3 className={styles.name}>{item.name}</h3>
      <p className={styles.description}>{item.description}</p>

      {item.sizeOptions && (
        <div className={styles.sizeSelector}>
          {item.sizeOptions.map((option) => (
            <button
              key={option.label}
              type="button"
              className={`${styles.sizeOption} ${selectedSize === option.label ? styles.sizeOptionActive : ''}`}
              onClick={() => onSelectSize(item.id, option.label)}
            >
              {option.label} · {formatINR(option.price)}
            </button>
          ))}
        </div>
      )}

      <div className={styles.cardFooter}>
        <span className={styles.vegBadge}>● Pure Veg</span>
        {item.availability === 'available' ? (
          <button
            type="button"
            className={styles.addButton}
            disabled={!canAdd}
            title={requiresSize ? 'Select a size first' : undefined}
            onClick={() => onAddToCart(item)}
          >
            {requiresSize ? 'Select Size' : 'Add to Cart'}
          </button>
        ) : (
          <span className={styles.priceNote}>Currently unavailable</span>
        )}
      </div>
      {justAdded && <p className={styles.toast}>Added to cart!</p>}
    </div>
  )
}

export function Menu() {
  const { addItem } = useCart()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | 'all'>('all')
  const [sortOrder, setSortOrder] = useState<SortOrder>('none')
  const [selectedSizes, setSelectedSizes] = useState<Record<string, MenuSizeOption['label']>>({})
  const [addedItemId, setAddedItemId] = useState<string | null>(null)

  const filteredItems = useMemo(() => {
    const byCategory = getMenuItemsByCategory(activeCategory)
    const query = search.trim().toLowerCase()
    const bySearch = query ? byCategory.filter((item) => item.name.toLowerCase().includes(query)) : byCategory
    return sortItems(bySearch, sortOrder)
  }, [activeCategory, search, sortOrder])

  const handleSelectSize = (itemId: string, size: MenuSizeOption['label']) => {
    setSelectedSizes((prev) => ({ ...prev, [itemId]: size }))
  }

  const handleAddToCart = (item: MenuItem) => {
    addItem(item, selectedSizes[item.id])
    setAddedItemId(item.id)
    window.setTimeout(() => setAddedItemId((current) => (current === item.id ? null : current)), 1600)
  }

  return (
    <section id="menu" className={styles.section}>
      <div className={styles.header}>
        <p className={styles.kicker}>Our Menu</p>
        <h2 className={styles.title}>The Actual Chaat Corner Menu</h2>
        <p className={styles.subtitle}>
          Search for a dish or browse by category — all 100% vegetarian and made fresh to order.
        </p>
      </div>

      <div className={styles.controls}>
        <div className={styles.searchRow}>
          <div className={styles.searchBar}>
            <Search size={16} className={styles.searchIcon} />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search food by name..."
              aria-label="Search menu items"
              className={styles.searchInput}
            />
          </div>
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value as SortOrder)}
            aria-label="Sort by price"
            className={styles.sortSelect}
          >
            <option value="none">Sort: Default</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>

        <div className={styles.categoryTabs}>
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`${styles.tab} ${activeCategory === 'all' ? styles.tabActive : ''}`}
          >
            All
          </button>
          {menuCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`${styles.tab} ${activeCategory === category.id ? styles.tabActive : ''}`}
            >
              {category.title}
            </button>
          ))}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <p className={styles.noResults}>No dishes match "{search}". Try a different search or category 🙂</p>
      ) : (
        <div className={styles.grid}>
          {filteredItems.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              selectedSize={selectedSizes[item.id]}
              onSelectSize={handleSelectSize}
              onAddToCart={handleAddToCart}
              justAdded={addedItemId === item.id}
            />
          ))}
        </div>
      )}
    </section>
  )
}
