// Este módulo maneja toda la lógica de búsqueda y filtrado de productos
import { success } from '~/plugins/sweetAlert'

export const state = () => ({
  searchQuery: '',
  priceRange: null,
  selectedCategories: [],
  onlyAvailable: false,
  searchActive: false,
  viewingAllResults: false,
  filteredProducts: [],
  hoveredProduct: null,
  activeCategory: null,
  isScrollingCategory: false,
  priceRanges: [
    { text: 'Todos los precios', value: null },
    { text: 'Hasta $5', value: { min: 0, max: 5 } },
    { text: '$5 - $10', value: { min: 5, max: 10 } },
    // { text: '$10 - $15', value: { min: 10, max: 15 } },
    // { text: '$15 - $20', value: { min: 15, max: 20 } },
    { text: 'Más de $20', value: { min: 20, max: 1000 } },
  ],
  categoryIcons: {
    Cafés: 'mdi-coffee',
    Postres: 'mdi-cake-variant',
    Bebidas: 'mdi-cup',
    Desayunos: 'mdi-food-croissant',
    Almuerzos: 'mdi-food',
    Cenas: 'mdi-food-steak',
    Entradas: 'mdi-silverware-fork-knife',
    Principales: 'mdi-food-turkey',
    Hamburguesas: 'mdi-hamburger',
    Pizzas: 'mdi-pizza',
    Promociones: 'mdi-sale',
  }
})

export const mutations = {
  SET_SEARCH_QUERY(state, query) {
    state.searchQuery = query
  },
  SET_PRICE_RANGE(state, range) {
    state.priceRange = range
  },
  SET_SELECTED_CATEGORIES(state, categories) {
    state.selectedCategories = categories
  },
  SET_ONLY_AVAILABLE(state, value) {
    state.onlyAvailable = value
  },
  SET_SEARCH_ACTIVE(state, value) {
    state.searchActive = value
  },
  SET_VIEWING_ALL_RESULTS(state, value) {
    state.viewingAllResults = value
  },
  SET_FILTERED_PRODUCTS(state, products) {
    state.filteredProducts = products
  },
  SET_HOVERED_PRODUCT(state, id) {
    state.hoveredProduct = id
  },
  SET_ACTIVE_CATEGORY(state, category) {
    state.activeCategory = category
  },
  SET_IS_SCROLLING_CATEGORY(state, value) {
    state.isScrollingCategory = value
  },
  RESET_FILTERS(state) {
    state.priceRange = null
    state.selectedCategories = []
    state.onlyAvailable = false
  },
  CLEAR_SEARCH(state) {
    state.searchQuery = ''
    state.searchActive = false
    state.viewingAllResults = false
    state.filteredProducts = []
  },
  SET_PRODUCTS(state, products) {
    state.filteredProducts = products
  }
}

export const actions = {
  updateSearchQuery({ commit, dispatch }, query) {
    commit('SET_SEARCH_QUERY', query)
    dispatch('handleSearch')
  },
  
  updatePriceRange({ commit }, range) {
    commit('SET_PRICE_RANGE', range)
  },
  
  updateSelectedCategories({ commit }, categories) {
    commit('SET_SELECTED_CATEGORIES', categories)
  },
  
  updateOnlyAvailable({ commit }, value) {
    commit('SET_ONLY_AVAILABLE', value)
  },
  
  setActiveCategory({ commit }, category) {
    commit('SET_ACTIVE_CATEGORY', category)
  },
  
  resetFilters({ commit, dispatch }) {
    commit('RESET_FILTERS')
    dispatch('handleSearch')
  },
  
  clearSearch({ commit }) {
    commit('CLEAR_SEARCH')
  },
  
  handleSearch({ commit, state, rootState }) {
    commit('SET_SEARCH_ACTIVE', true)
    commit('SET_VIEWING_ALL_RESULTS', false)
    
    // Si no hay términos de búsqueda ni filtros activos, no mostrar resultados
    if (
      !state.searchQuery &&
      state.selectedCategories.length === 0 &&
      !state.priceRange &&
      !state.onlyAvailable
    ) {
      commit('SET_SEARCH_ACTIVE', false)
      commit('SET_FILTERED_PRODUCTS', [])
      return
    }
    
    // Obtener todos los productos de todas las categorías
    let allProducts = []
    const productos = rootState.products.filterByCat || []
    
    productos.forEach((category) => {
      if (category.filter && category.filter.length) {
        allProducts = [
          ...allProducts,
          ...category.filter.map((product) => ({
            ...product,
            category: category.category,
          })),
        ]
      }
    })
    
    // Función auxiliar para calcular precio total
    const calculateProductPrice = (product) => {
      if (
        !product ||
        !product.portion ||
        product.portion.length === 0
      ) {
        return 0
      }
      
      const portionPrice = parseFloat(product.portion[0].price) || 0
      return portionPrice
    }
    
    // Filtrar productos según criterios
    const filteredProducts = allProducts.filter((item) => {
      const matchesQuery =
        !state.searchQuery ||
        item.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        (item.description &&
          item.description
            .toLowerCase()
            .includes(state.searchQuery.toLowerCase()))
      
      const matchesCategories =
        state.selectedCategories.length === 0 ||
        state.selectedCategories.includes(item.category)
      
      const matchesPrice =
        !state.priceRange ||
        (calculateProductPrice(item) >= state.priceRange.min &&
          calculateProductPrice(item) <= state.priceRange.max)
      
      const matchesAvailability = !state.onlyAvailable || item.stock
      
      return (
        matchesQuery &&
        matchesCategories &&
        matchesPrice &&
        matchesAvailability
      )
    })
    
    commit('SET_FILTERED_PRODUCTS', filteredProducts)
  },
  
  viewAllResults({ commit }) {
    commit('SET_VIEWING_ALL_RESULTS', true)
  },
  
  exitSearchResults({ commit }) {
    commit('SET_VIEWING_ALL_RESULTS', false)
  },
  
  setHoveredProduct({ commit }, id) {
    commit('SET_HOVERED_PRODUCT', id)
  },
  
  // Acción para establecer productos
  setProducts({ commit }, products) {
    commit('SET_PRODUCTS', products)
  },
  
  // Función para añadir productos al carrito
  quickAddToCart({ dispatch, commit, rootState }, product) {
    // Asegurarse de que tengamos datos válidos
    if (!product || !product.portion || product.portion.length === 0 || !product.stock) {
      alert('Agotado')
      return
    }
    
    // Obtener la porción predeterminada
    const defaultPortion = product.portion[0]
    
    // Calcular el precio total
    const productPrice = parseFloat(product.price) || 0
    const portionPrice = parseFloat(defaultPortion.price) || 0
    const totalPrice = Math.round((productPrice + portionPrice) * 100) / 100
    
    // Preparar los datos en el mismo formato que ProductDialog
    const data = {
      ...product,
      price: totalPrice,
      totalProducto: totalPrice,
      selectedPortion: defaultPortion,
      cantidad: 1,
    }
    
    // Usar la misma acción que en ProductDialog
    dispatch('carrito/addToCar', data, { root: true })
    
    // Mostrar notificación
    success.fire('¡Añadido al carrito!')
  }
}

export const getters = {
  searchResults: (state) => state.filteredProducts,
  hasSearchResults: (state) => state.filteredProducts.length > 0,
  isSearchActive: (state) => {
    const { searchQuery, priceRange, selectedCategories, onlyAvailable } = state
    return !!(searchQuery || (selectedCategories && selectedCategories.length > 0) || priceRange || onlyAvailable)
  },
  isViewingAllResults: (state) => state.viewingAllResults,
  getActiveCategory: (state) => state.activeCategory,
  getCategoryIcon: (state) => (category) => {
    return state.categoryIcons[category] || 'mdi-food-variant'
  },
  highlightMatch: (state) => (text) => {
    if (!text || !state.searchQuery || state.searchQuery.trim() === '') {
      return text
    }
    
    const regex = new RegExp(`(${state.searchQuery.trim()})`, 'gi')
    return text.replace(regex, '<span class="highlight-text">$1</span>')
  },
  
  // Nuevo getter para obtener categorías únicas
  uniqueCategories: (state, getters, rootState) => {
    const productos = rootState.products.filterByCat || []
    return productos.map(item => item.category)
  },
  
  // Nuevo getter para filtrar productos por categoría
  filteredProductsByCategory: (state, getters, rootState) => (category) => {
    const productos = rootState.products.filterByCat || []
    const categoryData = productos.find(item => item.category === category)
    
    if (!categoryData || !categoryData.filter) {
      return []
    }
    
    // Si está activado el filtro de "solo disponibles", filtrar acordemente
    if (state.onlyAvailable) {
      return categoryData.filter.filter(product => product.stock)
    }
    
    return categoryData.filter
  }
}
