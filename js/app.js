/* ============================================================
   SEG3125 Assignment 4 - ARSANIO E-Commerce
   Designer: Arsany Dematry
   React 16 class-component implementation (no build step).
   ============================================================ */
(function () {
  'use strict';

  var e = React.createElement;

  var ICONS = {
    search: [e('circle', { key: 1, cx: 11, cy: 11, r: 7 }), e('path', { key: 2, d: 'm20 20-4-4' })],
    bag: [e('path', { key: 1, d: 'M6 8h12l-1 12H7z' }), e('path', { key: 2, d: 'M9 8a3 3 0 0 1 6 0' })],
    menu: [e('path', { key: 1, d: 'M4 7h16M4 12h16M4 17h16' })],
    close: [e('path', { key: 1, d: 'm6 6 12 12M18 6 6 18' })],
    arrow: [e('path', { key: 1, d: 'M5 12h14M13 6l6 6-6 6' })],
    check: [e('path', { key: 1, d: 'm5 12 4 4L19 6' })],
    filter: [e('path', { key: 1, d: 'M4 6h16M7 12h10M10 18h4' })],
    chevron: [e('path', { key: 1, d: 'm8 10 4 4 4-4' })],
    plus: [e('path', { key: 1, d: 'M12 5v14M5 12h14' })],
    minus: [e('path', { key: 1, d: 'M5 12h14' })],
    trash: [e('path', { key: 1, d: 'M5 7h14M9 7V4h6v3M8 10v8M12 10v8M16 10v8M7 7l1 14h8l1-14' })],
    heart: [e('path', { key: 1, d: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z' })],
    star: [e('path', { key: 1, d: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2 7.5 14 3 9.6l6.2-.9z' })],
    truck: [e('path', { key: 1, d: 'M3 6h11v10H3zM14 10h4l3 3v3h-7z' }), e('circle', { key: 2, cx: 7, cy: 18, r: 2 }), e('circle', { key: 3, cx: 18, cy: 18, r: 2 })],
    rotate: [e('path', { key: 1, d: 'M20 7v5h-5M4 17v-5h5' }), e('path', { key: 2, d: 'M6.1 9a7 7 0 0 1 11.6-2L20 12M4 12l2.3 5a7 7 0 0 0 11.6-2' })],
    lock: [e('rect', { key: 1, x: 5, y: 10, width: 14, height: 11, rx: 2 }), e('path', { key: 2, d: 'M8 10V7a4 4 0 0 1 8 0v3' })],
    info: [e('circle', { key: 1, cx: 12, cy: 12, r: 9 }), e('path', { key: 2, d: 'M12 11v6M12 7h.01' })],
    alert: [e('path', { key: 1, d: 'M12 3 2.8 20h18.4z' }), e('path', { key: 2, d: 'M12 9v4M12 17h.01' })],
    chat: [e('path', { key: 1, d: 'M21 12a8 8 0 0 1-8 8H6l-4 2 1.5-4A8.5 8.5 0 1 1 21 12z' })],
    mail: [e('rect', { key: 1, x: 3, y: 5, width: 18, height: 14, rx: 2 }), e('path', { key: 2, d: 'm3 7 9 6 9-6' })],
    phone: [e('path', { key: 1, d: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z' })],
    clock: [e('circle', { key: 1, cx: 12, cy: 12, r: 9 }), e('path', { key: 2, d: 'M12 7v5l3 2' })],
    headset: [e('path', { key: 1, d: 'M4 13a8 8 0 0 1 16 0v5a2 2 0 0 1-2 2h-3v-7h5M4 13h5v7H6a2 2 0 0 1-2-2z' }), e('path', { key: 2, d: 'M15 20c0 1.1-.9 2-2 2h-1' })],
    ruler: [e('path', { key: 1, d: 'm4 15 11-11 5 5-11 11H4z' }), e('path', { key: 2, d: 'm12 7 2 2M9 10l2 2M6 13l2 2' })],
    card: [e('rect', { key: 1, x: 3, y: 5, width: 18, height: 14, rx: 2 }), e('path', { key: 2, d: 'M3 10h18M7 15h3' })],
    user: [e('circle', { key: 1, cx: 12, cy: 8, r: 4 }), e('path', { key: 2, d: 'M4 21a8 8 0 0 1 16 0' })],
    map: [e('path', { key: 1, d: 'm3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15' })],
    eye: [e('path', { key: 1, d: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z' }), e('circle', { key: 2, cx: 12, cy: 12, r: 3 })]
  };

  function Icon(props) {
    var name = props.name;
    var cls = 'icon' + (props.small ? ' icon-sm' : '') + (props.large ? ' icon-lg' : '') + (props.className ? ' ' + props.className : '');
    return e('svg', { className: cls, viewBox: '0 0 24 24', 'aria-hidden': props.label ? undefined : 'true', role: props.label ? 'img' : undefined, 'aria-label': props.label || undefined }, ICONS[name] || ICONS.info);
  }

  var COLOR_MAP = {
    Ink: '#18232d', Navy: '#274b67', Stone: '#c8c2b7', Sand: '#c9b390', Olive: '#596448', Burgundy: '#7b2733'
  };

  var PRODUCTS = [
    {
      id: 'meridian', name: 'Meridian Wool Overshirt', category: 'Outerwear', price: 178, oldPrice: 210,
      sizes: ['S','M','L','XL'], colors: ['Ink','Stone'], material: 'Wool blend', fit: 'Regular', rating: 4.8, reviews: 84,
      badges: ['Best seller','15% off'], stock: 7, image: 'assets/products/meridian-wool-overshirt.svg',
      description: 'A structured overshirt with the ease of a jacket and the polish of tailoring.', care: 'Dry clean or specialist wool cycle.'
    },
    {
      id: 'nocturne', name: 'Nocturne Tailored Coat', category: 'Outerwear', price: 298,
      sizes: ['S','M','L','XL'], colors: ['Ink','Navy'], material: 'Wool blend', fit: 'Regular', rating: 4.9, reviews: 41,
      badges: ['New'], stock: 5, image: 'assets/products/nocturne-tailored-coat.svg',
      description: 'A clean, architectural coat designed to move from commute to evening.', care: 'Dry clean only.'
    },
    {
      id: 'axis', name: 'Axis Knit Polo', category: 'Knitwear', price: 118,
      sizes: ['XS','S','M','L','XL'], colors: ['Burgundy','Ink','Stone'], material: 'Merino wool', fit: 'Slim', rating: 4.7, reviews: 63,
      badges: ['New'], stock: 12, image: 'assets/products/axis-knit-polo.svg',
      description: 'Fine-gauge merino with a modern collar and a refined close-to-body fit.', care: 'Hand wash cold; lay flat.'
    },
    {
      id: 'form', name: 'Form Pleated Trouser', category: 'Trousers', price: 148,
      sizes: ['XS','S','M','L','XL'], colors: ['Ink','Stone','Navy'], material: 'Wool blend', fit: 'Relaxed', rating: 4.8, reviews: 92,
      badges: ['Best seller'], stock: 18, image: 'assets/products/form-pleated-trouser.svg',
      description: 'A softly pleated trouser with a tapered leg and a comfortable higher rise.', care: 'Dry clean recommended.'
    },
    {
      id: 'atelier', name: 'Atelier Oxford Shirt', category: 'Shirts', price: 98,
      sizes: ['XS','S','M','L','XL'], colors: ['Stone','Navy'], material: 'Organic cotton', fit: 'Regular', rating: 4.6, reviews: 128,
      badges: [], stock: 25, image: 'assets/products/atelier-oxford-shirt.svg',
      description: 'A breathable organic-cotton shirt with crisp structure and soft finishing.', care: 'Machine wash cold; hang dry.'
    },
    {
      id: 'linea', name: 'Linea Merino Crew', category: 'Knitwear', price: 128,
      sizes: ['S','M','L','XL'], colors: ['Olive','Stone','Ink'], material: 'Merino wool', fit: 'Regular', rating: 4.9, reviews: 76,
      badges: ['Best seller'], stock: 14, image: 'assets/products/linea-merino-crew.svg',
      description: 'A temperature-regulating crewneck made for layering without bulk.', care: 'Hand wash cold; lay flat.'
    },
    {
      id: 'terrain', name: 'Terrain Utility Jacket', category: 'Outerwear', price: 218,
      sizes: ['S','M','L','XL'], colors: ['Olive','Ink'], material: 'Recycled nylon', fit: 'Relaxed', rating: 4.7, reviews: 54,
      badges: ['Low impact'], stock: 9, image: 'assets/products/terrain-utility-jacket.svg',
      description: 'Weather-ready recycled nylon with considered storage and a clean profile.', care: 'Machine wash gentle; hang dry.'
    },
    {
      id: 'frame', name: 'Frame Tapered Denim', category: 'Trousers', price: 138,
      sizes: ['XS','S','M','L','XL'], colors: ['Navy','Ink'], material: 'Organic cotton', fit: 'Slim', rating: 4.5, reviews: 109,
      badges: [], stock: 22, image: 'assets/products/frame-tapered-denim.svg',
      description: 'Comfort-stretch organic denim with a clean taper and minimal hardware.', care: 'Wash cold inside out.'
    },
    {
      id: 'halo', name: 'Halo Pima Tee', category: 'Tops', price: 68,
      sizes: ['XS','S','M','L','XL'], colors: ['Stone','Ink','Navy'], material: 'Organic cotton', fit: 'Regular', rating: 4.8, reviews: 214,
      badges: ['3 for 15% off'], stock: 32, image: 'assets/products/halo-pima-tee.svg',
      description: 'A substantial Pima-cotton tee with a smooth hand and reinforced neckline.', care: 'Machine wash cold.'
    },
    {
      id: 'structure', name: 'Structure Wool Blazer', category: 'Outerwear', price: 268,
      sizes: ['S','M','L','XL'], colors: ['Navy','Ink'], material: 'Wool blend', fit: 'Slim', rating: 4.8, reviews: 38,
      badges: ['Limited'], stock: 4, image: 'assets/products/structure-wool-blazer.svg',
      description: 'Half-lined tailoring with a quiet shoulder and flexible construction.', care: 'Dry clean only.'
    },
    {
      id: 'coast', name: 'Coast Linen Shirt', category: 'Shirts', price: 108, oldPrice: 128,
      sizes: ['XS','S','M','L','XL'], colors: ['Sand','Stone','Olive'], material: 'Linen', fit: 'Relaxed', rating: 4.6, reviews: 69,
      badges: ['15% off'], stock: 16, image: 'assets/products/coast-linen-shirt.svg',
      description: 'Airy European linen cut with room through the body for warm days.', care: 'Machine wash cold; hang dry.'
    },
    {
      id: 'arc', name: 'Arc Relaxed Cardigan', category: 'Knitwear', price: 158,
      sizes: ['S','M','L','XL'], colors: ['Sand','Burgundy','Ink'], material: 'Merino wool', fit: 'Relaxed', rating: 4.7, reviews: 47,
      badges: [], stock: 11, image: 'assets/products/arc-relaxed-cardigan.svg',
      description: 'A soft merino cardigan with a relaxed shape and clean front placket.', care: 'Hand wash cold; lay flat.'
    }
  ];

  var FACETS = {
    category: ['Outerwear','Shirts','Knitwear','Tops','Trousers'],
    size: ['XS','S','M','L','XL'],
    color: ['Ink','Navy','Stone','Sand','Olive','Burgundy'],
    material: ['Organic cotton','Merino wool','Wool blend','Linen','Recycled nylon'],
    fit: ['Slim','Regular','Relaxed']
  };

  var FAQS = [
    ['How does sizing run?', 'Most ARSANIO pieces follow standard Canadian sizing. Each product shows its fit - slim, regular, or relaxed - and the size guide gives body measurements. When between sizes, choose the larger size for layering.'],
    ['What is the delivery promise?', 'Orders over $200 receive complimentary standard delivery in Canada. Standard delivery is estimated at 3-5 business days. This prototype does not process a real shipment.'],
    ['Can I change or cancel an order?', 'Yes. The cart lets you change quantity or remove items before payment. During checkout, completed steps remain available through the Back button. After a real order, customer care would help before fulfilment.'],
    ['What is the return policy?', 'Unworn items with original tags would be eligible for return within 30 days. Final-sale items would be clearly labelled before purchase.'],
    ['Is payment processed here?', 'No. This is a course prototype. The payment form demonstrates input patterns, validation, error prevention, and confirmation without connecting to a payment service or storing card data.']
  ];

  var SAMPLE_REVIEWS = [
    { id: 'r1', productId: 'meridian', name: 'Daniel M.', location: 'Montreal, QC', rating: 5, title: 'Polished without feeling stiff', comment: 'The structure looks sharp, but the overshirt still layers comfortably over a knit. The fit notes were accurate and helped me choose my usual size.', date: 'June 18, 2026', verified: true },
    { id: 'r2', productId: 'linea', name: 'Julien R.', location: 'Ottawa, ON', rating: 5, title: 'The easiest layer in my wardrobe', comment: 'Light enough indoors and warm enough for a cool commute. I appreciated seeing material, care, fit, and stock together before adding it to the bag.', date: 'June 12, 2026', verified: true },
    { id: 'r3', productId: 'form', name: 'Alex T.', location: 'Toronto, ON', rating: 4, title: 'Relaxed fit with a clean line', comment: 'The trouser has more room through the seat than a slim cut, but still looks intentional. The size guide and clear return information reduced the risk of ordering online.', date: 'June 4, 2026', verified: true },
    { id: 'r4', productId: 'halo', name: 'Marc L.', location: 'Gatineau, QC', rating: 5, title: 'A premium everyday tee', comment: 'Substantial fabric, smooth neckline, and no unnecessary branding. The product page gave me enough information without making me read a wall of text.', date: 'May 29, 2026', verified: true }
  ];

  function money(value) {
    return new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(value);
  }

  function emptyFilters() {
    return { category: [], size: [], color: [], material: [], fit: [], maxPrice: 300 };
  }

  function includesAny(productValue, selected) {
    if (!selected.length) return true;
    if (Array.isArray(productValue)) return selected.some(function (v) { return productValue.indexOf(v) !== -1; });
    return selected.indexOf(productValue) !== -1;
  }

  function App() {
    React.Component.call(this);
    this.state = {
      filters: emptyFilters(), search: '', sort: 'featured', openFacet: { category: true, size: true, color: false, material: false, fit: false, price: true },
      mobileFilters: false, mobileMenu: false, cartOpen: false, productModal: null, selectedSize: 'M', selectedColor: '', sizeGuide: false,
      cart: [], wishlist: [], checkoutOpen: false, checkoutStep: 1,
      delivery: { first: '', last: '', email: '', address: '', city: '', province: 'Ontario', postal: '' },
      payment: { name: '', card: '', expiry: '', cvc: '' }, checkoutErrors: {}, orderSnapshot: null, orderNumber: '',
      survey: { rating: 0, reasons: [], comment: '', email: '' }, surveySubmitted: false,
      userReviews: [], reviewForm: { productId: 'meridian', rating: 0, title: '', comment: '', name: '' }, reviewErrors: {}, reviewSubmitted: false,
      support: { topic: 'Order and delivery', order: '', name: '', email: '', message: '', reply: 'Email' }, supportErrors: {}, supportSubmitted: false,
      openFaq: 0, toast: null, lastRemoved: null
    };
    this.searchInput = null;
    this.toastTimer = null;
    this.handleKeydown = this.handleKeydown.bind(this);
  }
  App.prototype = Object.create(React.Component.prototype);
  App.prototype.constructor = App;

  App.prototype.componentDidMount = function () {
    try {
      var saved = JSON.parse(localStorage.getItem('arsanio-cart') || '[]');
      if (Array.isArray(saved)) this.setState({ cart: saved });
    } catch (err) { /* ignore corrupt local state */ }
    document.addEventListener('keydown', this.handleKeydown);
  };

  App.prototype.componentDidUpdate = function (prevProps, prevState) {
    if (prevState.cart !== this.state.cart) {
      try { localStorage.setItem('arsanio-cart', JSON.stringify(this.state.cart)); } catch (err) { /* storage optional */ }
    }
    var anyOpen = this.state.cartOpen || this.state.productModal || this.state.sizeGuide || this.state.checkoutOpen || this.state.mobileFilters;
    document.body.classList.toggle('modal-open', Boolean(anyOpen));
  };

  App.prototype.componentWillUnmount = function () {
    document.removeEventListener('keydown', this.handleKeydown);
    if (this.toastTimer) clearTimeout(this.toastTimer);
  };

  App.prototype.handleKeydown = function (event) {
    var tag = document.activeElement && document.activeElement.tagName;
    var typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    if (event.key === '/' && !typing) {
      event.preventDefault();
      if (this.searchInput) {
        this.searchInput.focus();
        document.getElementById('shop').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    if (event.key === 'Escape') {
      this.setState({ cartOpen: false, productModal: null, sizeGuide: false, checkoutOpen: false, mobileFilters: false, mobileMenu: false });
    }
  };

  App.prototype.showToast = function (title, message, actionLabel, action) {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.setState({ toast: { title: title, message: message, actionLabel: actionLabel, action: action } });
    var self = this;
    this.toastTimer = setTimeout(function () { self.setState({ toast: null }); }, actionLabel ? 6500 : 4200);
  };

  App.prototype.toggleFilter = function (group, value) {
    var filters = Object.assign({}, this.state.filters);
    var current = filters[group].slice();
    var idx = current.indexOf(value);
    if (idx >= 0) current.splice(idx, 1); else current.push(value);
    filters[group] = current;
    this.setState({ filters: filters });
  };

  App.prototype.clearFilters = function () {
    this.setState({ filters: emptyFilters(), search: '' });
    this.showToast('Filters cleared', 'All products are visible again.');
  };

  App.prototype.applyPreset = function (name) {
    var filters = emptyFilters();
    if (name === 'workweek') { filters.category = ['Shirts','Trousers','Outerwear']; filters.fit = ['Slim','Regular']; }
    if (name === 'weekend') { filters.category = ['Tops','Knitwear']; filters.fit = ['Regular','Relaxed']; }
    if (name === 'warm') { filters.category = ['Outerwear','Knitwear']; filters.material = ['Merino wool','Wool blend']; }
    if (name === 'lowimpact') { filters.material = ['Organic cotton','Recycled nylon','Linen']; }
    this.setState({ filters: filters, search: '', sort: 'featured' });
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.showToast('Edit applied', 'The product grid now reflects the ' + name.replace('lowimpact','lower-impact') + ' edit.');
  };

  App.prototype.productMatches = function (product, filters, excludeGroup) {
    filters = filters || this.state.filters;
    var search = (this.state.search || '').trim().toLowerCase();
    if (search) {
      var haystack = [product.name, product.category, product.material, product.fit, product.description, product.colors.join(' ')].join(' ').toLowerCase();
      if (haystack.indexOf(search) === -1) return false;
    }
    if (excludeGroup !== 'category' && !includesAny(product.category, filters.category)) return false;
    if (excludeGroup !== 'size' && !includesAny(product.sizes, filters.size)) return false;
    if (excludeGroup !== 'color' && !includesAny(product.colors, filters.color)) return false;
    if (excludeGroup !== 'material' && !includesAny(product.material, filters.material)) return false;
    if (excludeGroup !== 'fit' && !includesAny(product.fit, filters.fit)) return false;
    if (excludeGroup !== 'price' && product.price > filters.maxPrice) return false;
    return true;
  };

  App.prototype.getFilteredProducts = function () {
    var self = this;
    var list = PRODUCTS.filter(function (p) { return self.productMatches(p); });
    var sort = this.state.sort;
    list.sort(function (a, b) {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'newest') return (b.badges.indexOf('New') >= 0 ? 1 : 0) - (a.badges.indexOf('New') >= 0 ? 1 : 0);
      return (b.badges.indexOf('Best seller') >= 0 ? 2 : 0) + b.rating - ((a.badges.indexOf('Best seller') >= 0 ? 2 : 0) + a.rating);
    });
    return list;
  };

  App.prototype.facetCount = function (group, option) {
    var self = this;
    return PRODUCTS.filter(function (p) {
      if (!self.productMatches(p, self.state.filters, group)) return false;
      if (group === 'category') return p.category === option;
      if (group === 'size') return p.sizes.indexOf(option) >= 0;
      if (group === 'color') return p.colors.indexOf(option) >= 0;
      if (group === 'material') return p.material === option;
      if (group === 'fit') return p.fit === option;
      return true;
    }).length;
  };

  App.prototype.openProduct = function (product) {
    this.setState({ productModal: product, selectedSize: product.sizes.indexOf('M') >= 0 ? 'M' : product.sizes[0], selectedColor: product.colors[0] });
  };

  App.prototype.addToCart = function (product, size, color, openCart) {
    size = size || (product.sizes.indexOf('M') >= 0 ? 'M' : product.sizes[0]);
    color = color || product.colors[0];
    var key = product.id + '-' + size + '-' + color;
    var cart = this.state.cart.slice();
    var existing = cart.find(function (item) { return item.key === key; });
    if (existing) {
      cart = cart.map(function (item) { return item.key === key ? Object.assign({}, item, { qty: item.qty + 1 }) : item; });
    } else {
      cart.push({ key: key, productId: product.id, size: size, color: color, qty: 1 });
    }
    this.setState({ cart: cart, productModal: null, cartOpen: Boolean(openCart) });
    this.showToast('Added to your bag', product.name + ' - ' + color + ', size ' + size + '.', 'View bag', this.setState.bind(this, { cartOpen: true }));
  };

  App.prototype.updateQty = function (key, delta) {
    var cart = this.state.cart.map(function (item) {
      return item.key === key ? Object.assign({}, item, { qty: Math.max(1, item.qty + delta) }) : item;
    });
    this.setState({ cart: cart });
  };

  App.prototype.removeCartItem = function (key) {
    var item = this.state.cart.find(function (i) { return i.key === key; });
    var cart = this.state.cart.filter(function (i) { return i.key !== key; });
    var self = this;
    this.setState({ cart: cart, lastRemoved: item });
    this.showToast('Item removed', 'The item was removed from your bag.', 'Undo', function () {
      if (item) self.setState({ cart: self.state.cart.concat([item]), toast: null, lastRemoved: null });
    });
  };

  App.prototype.cartDetails = function (source) {
    var cart = source || this.state.cart;
    return cart.map(function (item) {
      return Object.assign({}, item, { product: PRODUCTS.find(function (p) { return p.id === item.productId; }) });
    }).filter(function (item) { return item.product; });
  };

  App.prototype.cartSubtotal = function (source) {
    return this.cartDetails(source).reduce(function (sum, item) { return sum + item.product.price * item.qty; }, 0);
  };

  App.prototype.openCheckout = function () {
    if (!this.state.cart.length) return;
    this.setState({ cartOpen: false, checkoutOpen: true, checkoutStep: 1, checkoutErrors: {}, orderSnapshot: null });
  };

  App.prototype.handleDeliveryChange = function (name, value) {
    var delivery = Object.assign({}, this.state.delivery); delivery[name] = value;
    var errors = Object.assign({}, this.state.checkoutErrors); delete errors[name];
    this.setState({ delivery: delivery, checkoutErrors: errors });
  };

  App.prototype.handlePaymentChange = function (name, value) {
    if (name === 'card') value = value.replace(/\D/g, '').slice(0,16).replace(/(.{4})/g, '$1 ').trim();
    if (name === 'expiry') value = value.replace(/\D/g, '').slice(0,4).replace(/^(\d{2})(\d)/, '$1/$2');
    if (name === 'cvc') value = value.replace(/\D/g, '').slice(0,4);
    var payment = Object.assign({}, this.state.payment); payment[name] = value;
    var errors = Object.assign({}, this.state.checkoutErrors); delete errors[name];
    this.setState({ payment: payment, checkoutErrors: errors });
  };

  App.prototype.validateDelivery = function () {
    var d = this.state.delivery; var errors = {};
    if (!d.first.trim()) errors.first = 'Enter the first name for this delivery.';
    if (!d.last.trim()) errors.last = 'Enter the last name for this delivery.';
    if (!/^\S+@\S+\.\S+$/.test(d.email)) errors.email = 'Use an email format such as name@example.com.';
    if (d.address.trim().length < 5) errors.address = 'Enter a complete street address.';
    if (!d.city.trim()) errors.city = 'Enter the delivery city.';
    if (!/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(d.postal.trim())) errors.postal = 'Use a Canadian postal code such as K1N 6N5.';
    this.setState({ checkoutErrors: errors });
    return Object.keys(errors).length === 0;
  };

  App.prototype.validatePayment = function () {
    var p = this.state.payment; var errors = {};
    if (p.name.trim().length < 3) errors.payName = 'Enter the name shown on the card.';
    if (p.card.replace(/\s/g,'').length !== 16) errors.card = 'Enter a 16-digit demo card number.';
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(p.expiry)) errors.expiry = 'Use MM/YY, for example 08/29.';
    if (p.cvc.length < 3) errors.cvc = 'Enter the 3- or 4-digit security code.';
    this.setState({ checkoutErrors: errors });
    return Object.keys(errors).length === 0;
  };

  App.prototype.nextCheckout = function () {
    if (this.state.checkoutStep === 1) {
      if (this.validateDelivery()) this.setState({ checkoutStep: 2, checkoutErrors: {} });
      else this.showToast('Check the highlighted fields', 'Specific guidance is shown beside each field.');
      return;
    }
    if (this.state.checkoutStep === 2) {
      if (!this.validatePayment()) {
        this.showToast('Payment details need attention', 'No charge was attempted. Correct the highlighted fields and try again.');
        return;
      }
      var snapshot = this.state.cart.slice();
      var order = 'AR-' + String(Date.now()).slice(-6);
      this.setState({ checkoutStep: 3, orderSnapshot: snapshot, orderNumber: order, cart: [], checkoutErrors: {} });
      this.showToast('Order confirmed', 'A confirmation summary is ready. No real payment was processed.');
    }
  };

  App.prototype.closeCheckout = function () {
    this.setState({ checkoutOpen: false, checkoutStep: 1, orderSnapshot: null, orderNumber: '', payment: { name: '', card: '', expiry: '', cvc: '' }, checkoutErrors: {} });
  };

  App.prototype.toggleSurveyReason = function (reason) {
    var survey = Object.assign({}, this.state.survey); var reasons = survey.reasons.slice(); var idx = reasons.indexOf(reason);
    if (idx >= 0) reasons.splice(idx,1); else reasons.push(reason); survey.reasons = reasons;
    this.setState({ survey: survey });
  };

  App.prototype.submitSurvey = function (event) {
    event.preventDefault();
    if (!this.state.survey.rating) {
      this.showToast('Choose a rating first', 'A 1-to-5 rating lets us understand your overall experience.');
      return;
    }
    this.setState({ surveySubmitted: true });
    this.showToast('Thank you', 'Your prototype feedback has been recorded locally for this session.');
  };


  App.prototype.handleReviewChange = function (name, value) {
    var reviewForm = Object.assign({}, this.state.reviewForm); reviewForm[name] = value;
    var errors = Object.assign({}, this.state.reviewErrors); delete errors[name];
    this.setState({ reviewForm: reviewForm, reviewErrors: errors, reviewSubmitted: false });
  };

  App.prototype.submitReview = function (event) {
    event.preventDefault();
    var f = this.state.reviewForm; var errors = {};
    if (!f.rating) errors.rating = 'Choose a 1-to-5 star rating.';
    if (f.name.trim().length < 2) errors.name = 'Enter the name you want displayed.';
    if (f.title.trim().length < 4) errors.title = 'Add a short review title.';
    if (f.comment.trim().length < 15) errors.comment = 'Share at least 15 characters so the comment is useful.';
    if (Object.keys(errors).length) {
      this.setState({ reviewErrors: errors });
      this.showToast('Review needs a little more detail', 'Use the guidance shown beside the highlighted fields.');
      return;
    }
    var review = {
      id: 'user-' + Date.now(), productId: f.productId, name: f.name.trim(), location: 'Prototype visitor',
      rating: f.rating, title: f.title.trim(), comment: f.comment.trim(), date: 'Just now', verified: false
    };
    this.setState({
      userReviews: [review].concat(this.state.userReviews), reviewSubmitted: true, reviewErrors: {},
      reviewForm: { productId: f.productId, rating: 0, title: '', comment: '', name: '' }
    });
    this.showToast('Review added', 'Your written comment now appears first in the review section for this session.');
  };

  App.prototype.handleSupportChange = function (name, value) {
    var support = Object.assign({}, this.state.support); support[name] = value;
    var errors = Object.assign({}, this.state.supportErrors); delete errors[name];
    this.setState({ support: support, supportErrors: errors, supportSubmitted: false });
  };

  App.prototype.submitSupport = function (event) {
    event.preventDefault();
    var f = this.state.support; var errors = {};
    if (f.name.trim().length < 2) errors.supportName = 'Enter your name so support knows how to address you.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) errors.supportEmail = 'Use an email format such as name@example.com.';
    if (f.message.trim().length < 15) errors.supportMessage = 'Describe the question in at least 15 characters.';
    if (Object.keys(errors).length) {
      this.setState({ supportErrors: errors });
      this.showToast('Check the support request', 'Specific recovery guidance is shown beside each field.');
      return;
    }
    this.setState({ supportSubmitted: true, supportErrors: {} });
    this.showToast('Support request prepared', 'A prototype ticket number and next step are now visible.');
  };

  App.prototype.renderHeader = function () {
    var self = this; var count = this.state.cart.reduce(function (sum,item) { return sum + item.qty; },0);
    return e(React.Fragment || 'div', null,
      e('a', { className: 'skip-link', href: '#main-content' }, 'Skip to products'),
      e('div', { className: 'announcement', role: 'status' }, e('span', null, e('strong', null, 'Build your rotation.'), ' Save 15% when you choose any three essentials. Use ', e('span', { className: 'code' }, 'ROTATION15'), '.')),
      e('nav', { className: 'site-nav', 'aria-label': 'Main navigation' },
        e('div', { className: 'container nav-inner' + (this.state.mobileMenu ? ' menu-open' : '') },
          e('a', { href: '#top', className: 'brand', 'aria-label': 'Arsanio home' },
            e('img', { src: 'assets/arsanio-mark.svg', alt: '' }),
            e('span', { className: 'brand-copy' }, e('strong', null, 'ARSANIO'), e('span', null, 'Modern essentials / Assignment 4'))
          ),
          e('div', { className: 'nav-links' },
            e('a', { href: '#shop' }, 'Shop'), e('a', { href: '#reviews' }, 'Reviews'), e('a', { href: '#system-image' }, 'Our system'), e('a', { href: '#help' }, 'Help'), e('a', { href: '#support' }, 'Contact'), e('a', { href: '#survey' }, 'Feedback')
          ),
          e('div', { className: 'nav-actions' },
            e('button', { className: 'btn btn-outline btn-sm help-nav', type: 'button', onClick: function () { self.setState({ sizeGuide: true }); } }, e(Icon,{name:'ruler',small:true}), 'Size guide'),
            e('button', { className: 'btn btn-secondary btn-icon cart-button', type: 'button', onClick: function () { self.setState({ cartOpen: true }); }, 'aria-label': 'Open shopping bag with ' + count + ' items' },
              e(Icon, { name: 'bag' }), count > 0 ? e('span', { className: 'cart-count' }, count) : null
            ),
            e('button', { className: 'btn btn-outline btn-icon mobile-nav-toggle', type: 'button', onClick: function () { self.setState({ mobileMenu: !self.state.mobileMenu }); }, 'aria-expanded': this.state.mobileMenu, 'aria-label': 'Toggle navigation' }, e(Icon,{name: this.state.mobileMenu ? 'close':'menu'}))
          )
        )
      )
    );
  };

  App.prototype.renderHero = function () {
    var self = this;
    return e('header', { className: 'hero', id: 'top' },
      e('div', { className: 'container hero-grid' },
        e('div', { className: 'hero-copy-wrap' },
          e('p', { className: 'kicker' }, 'The city capsule / 2026'),
          e('h1', null, 'Dress with ', e('em', null, 'intention.' )),
          e('p', { className: 'hero-copy' }, 'ARSANIO curates precise, versatile menswear for work, weekends, and everything between. Explore by the attributes that matter to you, then move through a clear, guided checkout.'),
          e('div', { className: 'hero-actions' },
            e('a', { href: '#shop', className: 'btn btn-primary' }, 'Shop the collection', e(Icon,{name:'arrow'})),
            e('button', { type: 'button', className: 'btn btn-outline', onClick: function () { self.applyPreset('workweek'); } }, 'Build a workweek edit')
          ),
          e('ul', { className: 'hero-proof' },
            e('li', null, e(Icon,{name:'truck',small:true}), 'Free delivery over $200'),
            e('li', null, e(Icon,{name:'rotate',small:true}), '30-day return window'),
            e('li', null, e(Icon,{name:'lock',small:true}), 'Secure prototype checkout')
          )
        ),
        e('div', { className: 'hero-art-wrap' },
          e('div', { className: 'hero-art' }, e('img', { src: 'assets/hero-editorial.svg', alt: 'Editorial arrangement of the Nocturne coat, Linea merino crew, and Frame trouser' })),
          e('div', { className: 'hero-note' }, e('strong', null, 'Three pieces. One clear system.'), e('span', null, 'Coordinated colour, material, fit, and purpose.'))
        )
      )
    );
  };

  App.prototype.renderPresets = function () {
    var self = this;
    return e('div', { className: 'quick-presets', 'aria-label': 'Curated product edits' },
      e('div', { className: 'container preset-row' },
        e('span', { className: 'preset-label mono' }, 'Explore faster:'),
        e('button', { className: 'preset-chip', onClick: function () { self.applyPreset('workweek'); } }, 'Workweek edit'),
        e('button', { className: 'preset-chip', onClick: function () { self.applyPreset('weekend'); } }, 'Weekend layers'),
        e('button', { className: 'preset-chip', onClick: function () { self.applyPreset('warm'); } }, 'Warm layers'),
        e('button', { className: 'preset-chip', onClick: function () { self.applyPreset('lowimpact'); } }, 'Lower-impact materials')
      )
    );
  };

  App.prototype.renderFilterPanel = function (mobile) {
    var self = this;
    function group(label, key) {
      var open = self.state.openFacet[key];
      return e('div', { className: 'filter-group', key: key },
        e('button', { className: 'filter-toggle', type: 'button', onClick: function () { var o = Object.assign({}, self.state.openFacet); o[key] = !o[key]; self.setState({ openFacet: o }); }, 'aria-expanded': open },
          e('span', null, label), e(Icon,{name:'chevron',small:true})
        ),
        open ? e('div', { className: 'filter-options' }, FACETS[key].map(function (option) {
          var count = self.facetCount(key, option); var selected = self.state.filters[key].indexOf(option) >= 0;
          return e('label', { className: 'facet-option', key: option },
            e('input', { type: 'checkbox', checked: selected, disabled: count === 0 && !selected, onChange: function () { self.toggleFilter(key, option); } }),
            key === 'color' ? e('span', { className: 'color-swatch', style: { background: COLOR_MAP[option] } }) : null,
            e('span', { className: 'facet-label' }, e('span', null, option), e('span', { className: 'facet-count' }, count))
          );
        })) : null
      );
    }
    return e('aside', { className: 'filters-panel' + (mobile ? '' : ' desktop'), 'aria-label': 'Product filters' },
      e('div', { className: 'filters-head' }, e('h3', null, 'Refine products'), e('button', { className: 'link-btn', type: 'button', onClick: this.clearFilters.bind(this) }, 'Clear all')),
      group('Category','category'), group('Size','size'), group('Colour','color'), group('Material','material'), group('Fit','fit'),
      e('div', { className: 'filter-group' },
        e('button', { className: 'filter-toggle', type: 'button', onClick: function () { var o = Object.assign({}, self.state.openFacet); o.price = !o.price; self.setState({ openFacet: o }); }, 'aria-expanded': self.state.openFacet.price }, e('span', null, 'Price'), e(Icon,{name:'chevron',small:true})),
        self.state.openFacet.price ? e('div', { className: 'filter-options' },
          e('div', { className: 'range-output' }, e('span', null, 'Up to'), e('strong', null, money(self.state.filters.maxPrice))),
          e('input', { className: 'price-range', type: 'range', min: 70, max: 300, step: 10, value: self.state.filters.maxPrice, onChange: function (ev) { var f = Object.assign({}, self.state.filters,{maxPrice:Number(ev.target.value)}); self.setState({filters:f}); }, 'aria-label': 'Maximum price' })
        ) : null
      ),
      e('div', { className: 'filters-footer' }, e('button', { className: 'btn btn-primary', style: { width: '100%' }, onClick: function () { self.setState({ mobileFilters: false }); } }, mobile ? 'Show results' : 'Filters update instantly'))
    );
  };

  App.prototype.renderActiveFilters = function () {
    var self = this; var chips = [];
    ['category','size','color','material','fit'].forEach(function (group) {
      self.state.filters[group].forEach(function (value) { chips.push({ group: group, value: value }); });
    });
    if (this.state.filters.maxPrice < 300) chips.push({group:'price',value:'Under ' + money(this.state.filters.maxPrice)});
    if (this.state.search) chips.push({group:'search',value:'Search: “' + this.state.search + '”'});
    if (!chips.length) return e('div', { className: 'active-filter-row' }, e('span', { className: 'results-note' }, 'No filters applied - explore the complete collection.'));
    return e('div', { className: 'active-filter-row', 'aria-label': 'Active filters' },
      chips.map(function (chip, idx) {
        return e('span', { className: 'filter-chip', key: chip.group + chip.value }, chip.value,
          e('button', { type: 'button', 'aria-label': 'Remove filter ' + chip.value, onClick: function () {
            if (chip.group === 'price') { var f = Object.assign({}, self.state.filters,{maxPrice:300}); self.setState({filters:f}); }
            else if (chip.group === 'search') self.setState({search:''});
            else self.toggleFilter(chip.group, chip.value);
          } }, e(Icon,{name:'close',small:true}))
        );
      }),
      e('button', { className: 'link-btn clear-filters', type: 'button', onClick: this.clearFilters.bind(this) }, 'Clear all')
    );
  };

  App.prototype.renderProductCard = function (product) {
    var self = this; var wished = this.state.wishlist.indexOf(product.id) >= 0;
    return e('article', { className: 'product-card', key: product.id },
      e('div', { className: 'product-media' },
        e('button', { className: 'btn btn-icon wishlist-btn' + (wished ? ' active':''), type: 'button', 'aria-pressed': wished, 'aria-label': (wished ? 'Remove ':'Add ') + product.name + (wished ? ' from':' to') + ' favourites', onClick: function () {
          var list = self.state.wishlist.slice(); var ix = list.indexOf(product.id); if (ix >= 0) list.splice(ix,1); else list.push(product.id); self.setState({wishlist:list});
          self.showToast(wished ? 'Removed from favourites':'Saved for later', product.name + (wished ? ' was removed.':' is now in your favourites.'));
        } }, e(Icon,{name:'heart',small:true})),
        e('div', { className: 'product-badges' }, product.badges.map(function (badge) { return e('span', { className: 'badge' + (badge.indexOf('off')>=0 || badge.indexOf('15%')>=0 ? ' badge-sale' : badge === 'New' ? ' badge-new':''), key: badge }, badge); })),
        e('button', { type: 'button', onClick: function () { self.openProduct(product); }, style: { border: 0, padding: 0, background: 'transparent', width: '100%', cursor: 'pointer' }, 'aria-label': 'View details for ' + product.name },
          e('img', { src: product.image, alt: 'Editorial illustration of ' + product.name })
        )
      ),
      e('div', { className: 'product-body' },
        e('div', { className: 'product-overline' }, e('span', null, product.category + ' / ' + product.fit), e('span', null, product.stock <= 5 ? 'Only ' + product.stock + ' left' : 'In stock')),
        e('h3', { className: 'product-title' }, product.name),
        e('p', { className: 'product-description' }, product.description),
        e('div', { className: 'product-price-row' },
          e('span', null, e('span', { className: 'price' }, money(product.price)), product.oldPrice ? e('span', { className: 'original-price' }, money(product.oldPrice)) : null),
          e('span', { className: 'rating', 'aria-label': product.rating + ' out of 5 stars from ' + product.reviews + ' reviews' }, e(Icon,{name:'star',small:true}), product.rating + ' (' + product.reviews + ')')
        ),
        e('div', { className: 'product-actions' },
          e('button', { className: 'btn btn-primary btn-sm', type: 'button', onClick: function () { self.addToCart(product, 'M', product.colors[0], false); } }, 'Quick add M', e(Icon,{name:'plus',small:true})),
          e('button', { className: 'btn btn-outline btn-icon', type: 'button', onClick: function () { self.openProduct(product); }, 'aria-label': 'Choose size and colour for ' + product.name }, e(Icon,{name:'arrow'}))
        )
      )
    );
  };

  App.prototype.renderShop = function () {
    var self = this; var products = this.getFilteredProducts();
    return e('main', { id: 'main-content' },
      e('section', { className: 'section', id: 'shop' },
        e('div', { className: 'container' },
          e('div', { className: 'section-head' },
            e('div', null, e('p',{className:'kicker'},'Explore / divergent to convergent'), e('h2',{className:'section-title'},'Find your essential.'), e('p',{className:'section-lead'},'Start broad, then narrow by category, size, colour, material, fit, and price. Each facet uses familiar clothing language and updates the result set immediately.')),
            e('span',{className:'section-meta'},products.length + ' of ' + PRODUCTS.length + ' products')
          ),
          e('div', { className: 'shop-toolbar' },
            e('div', { className: 'search-wrap' }, e(Icon,{name:'search'}), e('input', { ref: function (node) { self.searchInput = node; }, className:'search-input', type:'search', value:this.state.search, onChange:function(ev){self.setState({search:ev.target.value});}, placeholder:'Search product, material, colour…', 'aria-label':'Search products' })),
            e('button', { className:'btn btn-outline mobile-filter-btn', type:'button', onClick:function(){self.setState({mobileFilters:true});} }, e(Icon,{name:'filter',small:true}), 'Filters'),
            e('select', { className:'sort-select', value:this.state.sort, onChange:function(ev){self.setState({sort:ev.target.value});}, 'aria-label':'Sort products' },
              e('option',{value:'featured'},'Sort: Featured'), e('option',{value:'newest'},'Newest first'), e('option',{value:'rating'},'Highest rated'), e('option',{value:'price-asc'},'Price: low to high'), e('option',{value:'price-desc'},'Price: high to low')
            )
          ),
          this.renderActiveFilters(),
          e('div', { className:'shop-layout' },
            this.renderFilterPanel(false),
            e('div', null,
              e('div',{className:'results-header'},e('strong',null, products.length + (products.length===1?' result':' results')),e('span',{className:'results-note'},'Press / to focus search')),
              products.length ? e('div',{className:'product-grid'},products.map(function(p){return self.renderProductCard(p);})) : e('div',{className:'no-results'},e(Icon,{name:'search'}),e('h3',null,'No products match yet.'),e('p',{className:'muted'},'Remove one or more filters, raise the price limit, or clear the search to recover.'),e('button',{className:'btn btn-primary',onClick:this.clearFilters.bind(this)},'Clear filters'))
            )
          )
        )
      )
    );
  };

  App.prototype.renderValueSection = function () {
    var cards = [
      ['truck','Delivery made clear','Free standard delivery appears automatically once the bag reaches $200.'],
      ['rotate','Control before commitment','Edit quantities, remove with undo, return to completed checkout steps, or close safely.'],
      ['ruler','Recognition over recall','Fit, size, colour, material, care, and order details stay visible where decisions happen.'],
      ['lock','Designed to prevent errors','Specific field guidance appears before confirmation; no real payment data is stored.']
    ];
    return e('section',{className:'section section-alt'},e('div',{className:'container'},
      e('div',{className:'section-head'},e('div',null,e('p',{className:'kicker'},'Confidence by design'),e('h2',{className:'section-title'},'A calm path from browse to buy.'),e('p',{className:'section-lead'},'The system communicates status, supports recovery, and keeps relevant information visible so shopping feels deliberate rather than risky.'))),
      e('div',{className:'value-grid'},cards.map(function(c){return e('article',{className:'value-card',key:c[1]},e('div',{className:'value-icon'},e(Icon,{name:c[0]})),e('h3',null,c[1]),e('p',null,c[2]));}))
    ));
  };


  App.prototype.renderReviews = function () {
    var self = this; var f = this.state.reviewForm; var errors = this.state.reviewErrors;
    var reviews = this.state.userReviews.concat(SAMPLE_REVIEWS);
    var productName = function (id) { var p = PRODUCTS.find(function (item) { return item.id === id; }); return p ? p.name : 'ARSANIO product'; };
    var stars = function (rating) { return e('span',{className:'review-stars','aria-label':rating+' out of 5 stars'},[1,2,3,4,5].map(function(n){return e('span',{className:n<=rating?'filled':'',key:n},'★');})); };
    var distribution = [[5,72],[4,19],[3,6],[2,2],[1,1]];
    return e('section',{className:'section section-alt',id:'reviews'},e('div',{className:'container'},
      e('div',{className:'section-head'},e('div',null,e('p',{className:'kicker'},'Customer reviews / written comments'),e('h2',{className:'section-title'},'Specific feedback, not empty praise.'),e('p',{className:'section-lead'},'Sample review content makes product quality, fit, and service expectations easier to recognize. Visitors can also add a written prototype review without leaving the page.')),e('span',{className:'section-meta'},reviews.length+' written reviews shown')),
      e('div',{className:'reviews-layout'},
        e('aside',{className:'review-summary-card'},e('div',{className:'review-score'},'4.8'),stars(5),e('strong',null,'Excellent overall'),e('p',{className:'muted'},'Based on 1,128 prototype ratings across the collection.'),e('div',{className:'rating-distribution'},distribution.map(function(row){return e('div',{className:'distribution-row',key:row[0]},e('span',null,row[0]+'★'),e('div',{className:'distribution-track'},e('span',{style:{width:row[1]+'%'}})),e('span',{className:'mono'},row[1]+'%'));})),e('div',{className:'verified-note'},e(Icon,{name:'check',small:true}),'Sample comments are clearly labelled and product-specific.')),
        e('div',{className:'review-list'},reviews.map(function(r){return e('article',{className:'review-card',key:r.id},e('div',{className:'review-card-head'},e('div',null,stars(r.rating),e('h3',null,r.title)),e('span',{className:'review-date mono'},r.date)),e('p',{className:'review-comment'},'“'+r.comment+'”'),e('div',{className:'review-meta'},e('span',null,e('strong',null,r.name),' / '+r.location),e('span',{className:r.verified?'verified-badge':'session-badge'},e(Icon,{name:r.verified?'check':'info',small:true}),r.verified?'Verified purchase':'Added this session'),e('span',{className:'product-review-link'},productName(r.productId))));}))
      ),
      e('div',{className:'write-review-shell'},
        e('div',{className:'write-review-intro'},e('p',{className:'kicker',style:{color:'#f2cf92'}},'Communicate / product feedback'),e('h3',null,'Add a written review.'),e('p',null,'A useful review mentions fit, material, quality, delivery, or the clarity of the shopping experience. It should help the next shopper decide.')),
        e('form',{className:'write-review-form',onSubmit:this.submitReview.bind(this)},this.state.reviewSubmitted?e('div',{className:'inline-success'},e('div',{className:'success-mark'},e(Icon,{name:'check',large:true})),e('div',null,e('h3',null,'Your review is visible above.'),e('p',{className:'muted'},'It is stored only in this browser session for the prototype.'),e('button',{className:'btn btn-outline',type:'button',onClick:function(){self.setState({reviewSubmitted:false});}},'Write another review'))):e('div',null,
          e('div',{className:'form-grid'},
            e('div',{className:'form-group'},e('label',{className:'form-label',htmlFor:'review-product'},'Product'),e('select',{id:'review-product',className:'field-control',value:f.productId,onChange:function(ev){self.handleReviewChange('productId',ev.target.value);}},PRODUCTS.map(function(p){return e('option',{value:p.id,key:p.id},p.name);}))),
            e('div',{className:'form-group'},e('label',{className:'form-label',htmlFor:'review-name'},'Display name'),e('input',{id:'review-name',className:'field-control'+(errors.name?' error':''),value:f.name,onChange:function(ev){self.handleReviewChange('name',ev.target.value);},placeholder:'e.g. Arsany D.','aria-invalid':Boolean(errors.name)}),errors.name?e('span',{className:'field-error'},e(Icon,{name:'alert',small:true}),errors.name):null),
            e('div',{className:'form-group full'},e('span',{className:'form-label'},'Rating'),e('div',{className:'star-input',role:'radiogroup','aria-label':'Review rating'},[1,2,3,4,5].map(function(n){return e('button',{type:'button',className:'star-button'+(f.rating>=n?' selected':''),onClick:function(){self.handleReviewChange('rating',n);},'aria-label':n+' star'+(n>1?'s':''),'aria-pressed':f.rating===n,key:n},'★');})),errors.rating?e('span',{className:'field-error'},e(Icon,{name:'alert',small:true}),errors.rating):null),
            e('div',{className:'form-group full'},e('label',{className:'form-label',htmlFor:'review-title'},'Review title'),e('input',{id:'review-title',className:'field-control'+(errors.title?' error':''),value:f.title,onChange:function(ev){self.handleReviewChange('title',ev.target.value);},placeholder:'Summarize your experience','aria-invalid':Boolean(errors.title)}),errors.title?e('span',{className:'field-error'},e(Icon,{name:'alert',small:true}),errors.title):null),
            e('div',{className:'form-group full'},e('label',{className:'form-label',htmlFor:'review-comment'},'Written comment'),e('textarea',{id:'review-comment',className:'field-control'+(errors.comment?' error':''),maxLength:600,value:f.comment,onChange:function(ev){self.handleReviewChange('comment',ev.target.value);},placeholder:'What should another shopper know?','aria-invalid':Boolean(errors.comment)}),errors.comment?e('span',{className:'field-error'},e(Icon,{name:'alert',small:true}),errors.comment):e('span',{className:'field-help'},f.comment.length+' / 600 characters'))
          ),e('button',{className:'btn btn-primary',type:'submit'},'Publish prototype review',e(Icon,{name:'arrow'}))
        ))
      )
    ));
  };

  App.prototype.renderSystemImage = function () {
    return e('section',{className:'section',id:'system-image'},e('div',{className:'container philosophy-grid'},
      e('div',{className:'philosophy-card'},
        e('p',{className:'kicker',style:{color:'#f1cc8b'}},'System image / compatible organization'),
        e('h2',null,'The store speaks the shopper’s language.'),
        e('p',null,'ARSANIO organizes products by the attributes people naturally use when evaluating clothing. The interface mirrors the user’s semantic network instead of exposing internal catalogue codes.'),
        e('div',{className:'philosophy-points'},
          e('div',{className:'philosophy-point'},e('span',{className:'no'},'01'),e('span',null,e('strong',null,'Recognizable concepts'),e('span',null,'Category, size, colour, material, fit, price, stock, and care.'))),
          e('div',{className:'philosophy-point'},e('span',{className:'no'},'02'),e('span',null,e('strong',null,'Progressive convergence'),e('span',null,'Every facet narrows options while keeping result counts visible.'))),
          e('div',{className:'philosophy-point'},e('span',{className:'no'},'03'),e('span',null,e('strong',null,'Consistent voice'),e('span',null,'We guide; you remain in control. Product language stays specific and plain.')))
        )
      ),
      e('div',{className:'semantic-card'},e('img',{src:'assets/semantic-network.svg',alt:'Semantic network showing clothing connected to category, size, colour, material, fit, price, availability, and care'}))
    ));
  };

  App.prototype.renderHelp = function () {
    var self = this;
    return e('section',{className:'section section-alt',id:'help'},e('div',{className:'container faq-layout'},
      e('aside',{className:'help-card'},e('p',{className:'kicker',style:{color:'#d8eeee'}},'Help and documentation'),e('h2',null,'Answers near the decision.'),e('p',null,'Good help is brief, searchable by the user’s question, and available without blocking the task.'),e('button',{className:'btn btn-warm',type:'button',onClick:function(){self.setState({sizeGuide:true});}},e(Icon,{name:'ruler',small:true}),'Open size guide'),e('ul',{className:'help-list'},e('li',null,e(Icon,{name:'check',small:true}),'Product fit is shown on every card.'),e('li',null,e(Icon,{name:'check',small:true}),'Checkout errors explain exactly how to recover.'),e('li',null,e(Icon,{name:'check',small:true}),'Completed steps remain reversible.'))),
      e('div',{className:'accordion'},FAQS.map(function(item,index){var open=self.state.openFaq===index;return e('article',{className:'accordion-item',key:item[0]},e('button',{className:'accordion-button',type:'button',onClick:function(){self.setState({openFaq:open?-1:index});},'aria-expanded':open},e('span',null,item[0]),e(Icon,{name:'chevron'})),open?e('div',{className:'accordion-answer'},item[1]):null);}))
    ));
  };


  App.prototype.renderSupport = function () {
    var self = this; var f = this.state.support; var errors = this.state.supportErrors;
    return e('section',{className:'section',id:'support'},e('div',{className:'container'},
      e('div',{className:'section-head'},e('div',null,e('p',{className:'kicker'},'Dedicated contact and support'),e('h2',{className:'section-title'},'Talk to a person when the FAQ is not enough.'),e('p',{className:'section-lead'},'The support area separates quick documentation from a direct help request. Clear channels, hours, response expectations, and field-level guidance reduce uncertainty.'))),
      e('div',{className:'support-layout'},
        e('div',{className:'support-channels'},
          e('article',{className:'support-channel featured'},e('div',{className:'support-icon'},e(Icon,{name:'headset'})),e('p',{className:'kicker',style:{color:'#d8eeee'}},'Customer care'),e('h3',null,'We will help you find the next step.'),e('p',null,'Questions about sizing, delivery, returns, or a prototype order are welcome. Choose the channel that fits the urgency.'),e('a',{className:'btn btn-warm',href:'mailto:support@arsanio.example'},e(Icon,{name:'mail',small:true}),'Email support')),
          e('article',{className:'support-channel'},e('div',{className:'support-icon'},e(Icon,{name:'mail'})),e('h3',null,'Email'),e('a',{href:'mailto:support@arsanio.example'},'support@arsanio.example'),e('p',{className:'muted'},'Prototype address / response target within one business day.')),
          e('article',{className:'support-channel'},e('div',{className:'support-icon'},e(Icon,{name:'phone'})),e('h3',null,'Phone'),e('a',{href:'tel:+16135550148'},'+1 613 555 0148'),e('p',{className:'muted'},'Prototype number / Monday-Friday, 9:00-18:00 ET.')),
          e('article',{className:'support-channel'},e('div',{className:'support-icon'},e(Icon,{name:'clock'})),e('h3',null,'Before contacting us'),e('a',{href:'#help'},'Check delivery, returns, payment, and sizing answers'),e('p',{className:'muted'},'Documentation remains available without opening a ticket.'))
        ),
        e('form',{className:'support-form',onSubmit:this.submitSupport.bind(this)},this.state.supportSubmitted?e('div',{className:'support-confirmation'},e('div',{className:'success-mark'},e(Icon,{name:'check',large:true})),e('p',{className:'kicker'},'Ticket ARS-'+String(Date.now()).slice(-5)),e('h3',null,'Your support request is prepared.'),e('p',{className:'muted'},'For this prototype, no message is transmitted. In a live store, a confirmation would be sent to '+f.email+'.'),e('div',{className:'support-next'},e('strong',null,'Expected reply'),e('span',null,f.reply==='Phone'?'A support agent would call during service hours.':'A support agent would reply within one business day.')),e('button',{className:'btn btn-outline',type:'button',onClick:function(){self.setState({supportSubmitted:false,support:{topic:'Order and delivery',order:'',name:'',email:'',message:'',reply:'Email'}});}},'Send another request')):e('div',null,
          e('div',{className:'support-form-head'},e('div',null,e('p',{className:'kicker'},'Contact form'),e('h3',null,'How can we help?')),e('span',{className:'survey-time',style:{color:'#8a601f'}},e(Icon,{name:'lock',small:true}),'Prototype / no data sent')),
          e('div',{className:'form-grid'},
            e('div',{className:'form-group'},e('label',{className:'form-label',htmlFor:'support-topic'},'Topic'),e('select',{id:'support-topic',className:'field-control',value:f.topic,onChange:function(ev){self.handleSupportChange('topic',ev.target.value);}},['Order and delivery','Returns and exchanges','Sizing and product','Website accessibility','Other'].map(function(option){return e('option',{value:option,key:option},option);}))),
            e('div',{className:'form-group'},e('label',{className:'form-label',htmlFor:'support-order'},'Order number (optional)'),e('input',{id:'support-order',className:'field-control',value:f.order,onChange:function(ev){self.handleSupportChange('order',ev.target.value);},placeholder:'e.g. AR-123456'})),
            e('div',{className:'form-group'},e('label',{className:'form-label',htmlFor:'support-name'},'Name'),e('input',{id:'support-name',className:'field-control'+(errors.supportName?' error':''),value:f.name,onChange:function(ev){self.handleSupportChange('name',ev.target.value);},autoComplete:'name','aria-invalid':Boolean(errors.supportName)}),errors.supportName?e('span',{className:'field-error'},e(Icon,{name:'alert',small:true}),errors.supportName):null),
            e('div',{className:'form-group'},e('label',{className:'form-label',htmlFor:'support-email'},'Email'),e('input',{id:'support-email',type:'email',className:'field-control'+(errors.supportEmail?' error':''),value:f.email,onChange:function(ev){self.handleSupportChange('email',ev.target.value);},placeholder:'you@example.com',autoComplete:'email','aria-invalid':Boolean(errors.supportEmail)}),errors.supportEmail?e('span',{className:'field-error'},e(Icon,{name:'alert',small:true}),errors.supportEmail):null),
            e('div',{className:'form-group full'},e('span',{className:'form-label'},'Preferred reply'),e('div',{className:'reply-options'},['Email','Phone'].map(function(option){return e('button',{type:'button',className:'option-btn'+(f.reply===option?' selected':''),onClick:function(){self.handleSupportChange('reply',option);},'aria-pressed':f.reply===option,key:option},e(Icon,{name:option==='Email'?'mail':'phone',small:true}),option);}))),
            e('div',{className:'form-group full'},e('label',{className:'form-label',htmlFor:'support-message'},'How can we help?'),e('textarea',{id:'support-message',className:'field-control'+(errors.supportMessage?' error':''),maxLength:700,value:f.message,onChange:function(ev){self.handleSupportChange('message',ev.target.value);},placeholder:'Include the product, size, or step where you need help.','aria-invalid':Boolean(errors.supportMessage)}),errors.supportMessage?e('span',{className:'field-error'},e(Icon,{name:'alert',small:true}),errors.supportMessage):e('span',{className:'field-help'},f.message.length+' / 700 characters'))
          ),e('button',{className:'btn btn-primary',type:'submit'},'Prepare support request',e(Icon,{name:'arrow'}))
        ))
      )
    ));
  };

  App.prototype.renderSurvey = function () {
    var self = this; var s = this.state.survey;
    return e('section',{className:'section section-warm',id:'survey'},e('div',{className:'container survey-shell'},
      e('div',{className:'survey-intro'},e('div',null,e('p',{className:'kicker',style:{color:'#f2cf92'}},'Communicate / engage in a connection'),e('h2',null,'How did shopping feel today?'),e('p',null,'Your perspective helps us remove friction. This optional survey stays at the end of the visit, asks only what is useful, and never interrupts checkout.')),e('span',{className:'survey-time'},e(Icon,{name:'chat',small:true}),'About 30 seconds / optional')),
      e('form',{className:'survey-card',onSubmit:this.submitSurvey.bind(this)},this.state.surveySubmitted ? e('div',{className:'survey-thanks'},e('div',{className:'success-mark'},e(Icon,{name:'check',large:true})),e('h3',null,'Thank you for helping us improve.'),e('p',{className:'muted'},'Your feedback was accepted for this prototype session.'),e('button',{className:'btn btn-outline',type:'button',onClick:function(){self.setState({surveySubmitted:false,survey:{rating:0,reasons:[],comment:'',email:''}});}},'Send another response')) : e('div',null,
        e('h3',null,'Overall, how easy was it to find what you needed?'),e('p',{className:'muted'},'1 means difficult; 5 means effortless.'),
        e('div',{className:'rating-row',role:'radiogroup','aria-label':'Ease rating'},[1,2,3,4,5].map(function(n){return e('button',{type:'button',className:'rating-btn'+(s.rating===n?' selected':''),'aria-pressed':s.rating===n,onClick:function(){self.setState({survey:Object.assign({},s,{rating:n})});},key:n},n);})),
        e('label',{className:'form-label'},'What influenced your rating? (optional)'),
        e('div',{className:'reason-chips'},['Filters','Product clarity','Checkout','Visual design','Mobile layout'].map(function(r){var chosen=s.reasons.indexOf(r)>=0;return e('button',{type:'button',className:'reason-chip'+(chosen?' selected':''),'aria-pressed':chosen,onClick:function(){self.toggleSurveyReason(r);},key:r},r);})),
        e('div',{className:'form-group'},e('label',{className:'form-label',htmlFor:'survey-comment'},'What should we keep or change?'),e('textarea',{id:'survey-comment',className:'field-control',maxLength:400,value:s.comment,onChange:function(ev){self.setState({survey:Object.assign({},self.state.survey,{comment:ev.target.value})});},placeholder:'A short comment is enough.'}),e('span',{className:'field-help'},s.comment.length+' / 400 characters')),
        e('div',{className:'form-group',style:{marginTop:'12px'}},e('label',{className:'form-label',htmlFor:'survey-email'},'Email for follow-up (optional)'),e('input',{id:'survey-email',className:'field-control',type:'email',value:s.email,onChange:function(ev){self.setState({survey:Object.assign({},self.state.survey,{email:ev.target.value})});},placeholder:'you@example.com'})),
        e('button',{className:'btn btn-primary',type:'submit',style:{marginTop:'18px'}},'Share feedback',e(Icon,{name:'arrow'}))
      ))
    ));
  };

  App.prototype.renderFooter = function () {
    var self = this;
    return e('footer',{className:'site-footer'},e('div',{className:'container'},
      e('div',{className:'footer-grid'},
        e('div',null,e('div',{className:'footer-brand'},e('img',{src:'assets/arsanio-mark.svg',alt:''}),e('span',null,e('strong',null,'ARSANIO'),e('div',null,'Modern essentials, deliberately made.'))),e('p',null,'A high-fidelity React e-commerce prototype created by Arsany Dematry for SEG3125 Assignment 4.')),
        e('div',null,e('h3',null,'Shop'),e('ul',{className:'footer-links'},e('li',null,e('a',{href:'#shop'},'All products')),e('li',null,e('button',{className:'link-btn',onClick:function(){self.applyPreset('workweek');}},'Workweek edit')),e('li',null,e('button',{className:'link-btn',onClick:function(){self.applyPreset('weekend');}},'Weekend layers')))),
        e('div',null,e('h3',null,'Support'),e('ul',{className:'footer-links'},e('li',null,e('button',{className:'link-btn',onClick:function(){self.setState({sizeGuide:true});}},'Size guide')),e('li',null,e('a',{href:'#help'},'Delivery & returns')),e('li',null,e('a',{href:'#support'},'Contact support')),e('li',null,e('a',{href:'#reviews'},'Customer reviews')),e('li',null,e('a',{href:'#survey'},'Share feedback')))),
        e('div',null,e('h3',null,'Project'),e('ul',{className:'footer-links'},e('li',null,e('a',{href:'#system-image'},'System image')),e('li',null,e('a',{href:'#shop'},'Faceted search')),e('li',null,e('span',null,'React + custom CSS'))))
      ),
      e('div',{className:'footer-bottom'},e('span',null,'Designed by Arsany Dematry / Student 300297626'),e('span',null,'Prototype only - no real payments or orders'))
    ));
  };

  App.prototype.renderCartDrawer = function () {
    if (!this.state.cartOpen) return null;
    var self=this, details=this.cartDetails(), subtotal=this.cartSubtotal(), shipping=subtotal>=200?0:12, progress=Math.min(100,subtotal/200*100);
    return e(React.Fragment || 'div',null,
      e('div',{className:'overlay',onClick:function(){self.setState({cartOpen:false});}}),
      e('aside',{className:'drawer',role:'dialog','aria-modal':'true','aria-labelledby':'bag-title'},
        e('div',{className:'drawer-header'},e('h2',{id:'bag-title'},'Your bag ('+details.reduce(function(s,i){return s+i.qty;},0)+')'),e('button',{className:'btn btn-outline btn-icon',type:'button',onClick:function(){self.setState({cartOpen:false});},'aria-label':'Close bag'},e(Icon,{name:'close'}))),
        e('div',{className:'drawer-body'},details.length?details.map(function(item){return e('article',{className:'cart-item',key:item.key},e('img',{src:item.product.image,alt:''}),e('div',null,e('h3',null,item.product.name),e('div',{className:'cart-variant'},item.color+' / Size '+item.size),e('div',{className:'qty-control','aria-label':'Quantity controls'},e('button',{type:'button',onClick:function(){self.updateQty(item.key,-1);},'aria-label':'Decrease quantity'},e(Icon,{name:'minus',small:true})),e('span',null,item.qty),e('button',{type:'button',onClick:function(){self.updateQty(item.key,1);},'aria-label':'Increase quantity'},e(Icon,{name:'plus',small:true}))),e('div',{className:'price',style:{marginTop:'7px'}},money(item.product.price*item.qty))),e('button',{className:'cart-remove',type:'button',onClick:function(){self.removeCartItem(item.key);},'aria-label':'Remove '+item.product.name},e(Icon,{name:'trash'})));}):e('div',{className:'cart-empty'},e('div',{className:'empty-icon'},e(Icon,{name:'bag',large:true})),e('h3',null,'Your bag is ready when you are.'),e('p',{className:'muted'},'Explore the collection and add an item. Size, colour, and price will stay visible here.'),e('button',{className:'btn btn-primary',onClick:function(){self.setState({cartOpen:false});document.getElementById('shop').scrollIntoView({behavior:'smooth'});}},'Browse products'))),
        details.length?e('div',{className:'drawer-footer'},e('div',{className:'shipping-meter'},e('div',{className:'shipping-copy'},e('span',null,subtotal>=200?'Complimentary delivery unlocked':money(200-subtotal)+' until free delivery'),e('span',null,Math.round(progress)+'%')),e('div',{className:'meter','aria-hidden':'true'},e('span',{style:{width:progress+'%'}}))),e('div',{className:'cart-totals'},e('div',{className:'total-row'},e('span',null,'Subtotal'),e('strong',null,money(subtotal))),e('div',{className:'total-row'},e('span',null,'Delivery'),e('strong',null,shipping===0?'Complimentary':money(shipping))),e('div',{className:'total-row grand'},e('span',null,'Estimated total'),e('span',null,money(subtotal+shipping)))),e('button',{className:'btn btn-primary',style:{width:'100%'},onClick:this.openCheckout.bind(this)},'Continue to delivery',e(Icon,{name:'arrow'})),e('div',{className:'secure-note'},e(Icon,{name:'lock',small:true}),'Review your order before the demo payment step.')):null
      )
    );
  };

  App.prototype.renderProductModal = function () {
    var p=this.state.productModal;if(!p)return null;var self=this;
    return e(React.Fragment || 'div',null,e('div',{className:'overlay',onClick:function(){self.setState({productModal:null});}}),e('div',{className:'modal-shell'},e('section',{className:'modal-card',role:'dialog','aria-modal':'true','aria-labelledby':'product-modal-title'},
      e('div',{className:'modal-header'},e('span',{className:'mono muted'},p.category+' / '+p.material),e('button',{className:'btn btn-outline btn-icon',type:'button',onClick:function(){self.setState({productModal:null});},'aria-label':'Close product details'},e(Icon,{name:'close'}))),
      e('div',{className:'modal-body product-modal-grid'},e('div',{className:'product-modal-image'},e('img',{src:p.image,alt:'Editorial illustration of '+p.name})),e('div',{className:'product-modal-copy'},e('p',{className:'kicker'},p.fit+' fit / '+p.stock+' in stock'),e('h2',{id:'product-modal-title'},p.name),e('div',{className:'product-price-row'},e('span',{className:'price'},money(p.price)),e('span',{className:'rating'},e(Icon,{name:'star',small:true}),p.rating+' from '+p.reviews+' reviews')),e('button',{className:'link-btn product-review-jump',type:'button',onClick:function(){self.setState({productModal:null});setTimeout(function(){document.getElementById('reviews').scrollIntoView({behavior:'smooth'});},40);}},'Read written customer comments'),e('p',{className:'lead'},p.description),e('div',{className:'detail-list'},e('div',{className:'detail-item'},e('span',null,'Material'),e('strong',null,p.material)),e('div',{className:'detail-item'},e('span',null,'Fit'),e('strong',null,p.fit)),e('div',{className:'detail-item'},e('span',null,'Care'),e('strong',null,p.care)),e('div',{className:'detail-item'},e('span',null,'Returns'),e('strong',null,'30 days'))),e('div',{className:'option-label'},e('span',null,'Choose size'),e('button',{className:'link-btn',type:'button',onClick:function(){self.setState({sizeGuide:true});}},'View size guide')),e('div',{className:'option-row'},p.sizes.map(function(size){return e('button',{className:'option-btn'+(self.state.selectedSize===size?' selected':''),type:'button','aria-pressed':self.state.selectedSize===size,onClick:function(){self.setState({selectedSize:size});},key:size},size);})),e('div',{className:'option-label'},e('span',null,'Choose colour'),e('span',{className:'muted'},self.state.selectedColor)),e('div',{className:'option-row'},p.colors.map(function(color){return e('button',{className:'option-btn color-option'+(self.state.selectedColor===color?' selected':''),type:'button','aria-pressed':self.state.selectedColor===color,onClick:function(){self.setState({selectedColor:color});},key:color},e('span',{className:'color-swatch',style:{background:COLOR_MAP[color]}}),color);})),e('div',{className:'add-row'},e('button',{className:'btn btn-primary',onClick:function(){self.addToCart(p,self.state.selectedSize,self.state.selectedColor,true);}},'Add to bag - '+money(p.price),e(Icon,{name:'bag',small:true})),e('button',{className:'btn btn-outline btn-icon','aria-label':'Save to favourites'},e(Icon,{name:'heart'}))))
    ))));
  };

  App.prototype.renderSizeGuide = function () {
    if (!this.state.sizeGuide) return null;
    var self = this;
    var rows = [
      ['XS','86-91 cm','71-76 cm','44'],
      ['S','91-97 cm','76-81 cm','46'],
      ['M','97-102 cm','81-86 cm','48'],
      ['L','102-107 cm','86-91 cm','50'],
      ['XL','107-114 cm','91-99 cm','52']
    ];
    return e(React.Fragment || 'div', null,
      e('div', { className: 'overlay', style: { zIndex: 540 }, onClick: function () { self.setState({ sizeGuide: false }); } }),
      e('div', { className: 'modal-shell', style: { zIndex: 550 } },
        e('section', { className: 'modal-card narrow', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'size-guide-title' },
          e('div', { className: 'modal-header' },
            e('h2', { id: 'size-guide-title' }, 'ARSANIO size guide'),
            e('button', { className: 'btn btn-outline btn-icon', onClick: function () { self.setState({ sizeGuide: false }); }, 'aria-label': 'Close size guide' }, e(Icon, { name: 'close' }))
          ),
          e('div', { className: 'modal-body' },
            e('p', { className: 'muted' }, 'Use body measurements, then check the product fit label. Slim sits closer; relaxed allows more room and layering.'),
            e('table', { className: 'size-table' },
              e('thead', null, e('tr', null, e('th', null, 'Size'), e('th', null, 'Chest'), e('th', null, 'Waist'), e('th', null, 'EU'))),
              e('tbody', null, rows.map(function (row) {
                return e('tr', { key: row[0] }, row.map(function (cell, i) { return e('td', { key: i }, cell); }));
              }))
            ),
            e('div', { className: 'secure-note' }, e(Icon, { name: 'info', small: true }), 'Prototype measurements are illustrative.')
          )
        )
      )
    );
  };

  App.prototype.renderCheckout = function () {
    if (!this.state.checkoutOpen) return null;
    var self = this;
    var step = this.state.checkoutStep;
    var source = this.state.orderSnapshot || this.state.cart;
    var details = this.cartDetails(source);
    var subtotal = this.cartSubtotal(source);
    var shipping = subtotal >= 200 ? 0 : 12;
    var total = subtotal + shipping;
    var errors = this.state.checkoutErrors;
    var d = this.state.delivery;
    var p = this.state.payment;
    var steps = ['Bag', 'Delivery', 'Payment', 'Confirmation'];

    function field(id, label, value, onChange, opts) {
      opts = opts || {};
      var err = errors[id];
      return e('div', { className: 'form-group' + (opts.full ? ' full' : '') },
        e('label', { className: 'form-label', htmlFor: 'checkout-' + id }, label),
        e('input', {
          id: 'checkout-' + id,
          className: 'field-control' + (err ? ' error' : ''),
          type: opts.type || 'text',
          value: value,
          onChange: function (ev) { onChange(ev.target.value); },
          placeholder: opts.placeholder || '',
          autoComplete: opts.autoComplete || 'off',
          'aria-invalid': Boolean(err),
          'aria-describedby': err ? 'error-' + id : undefined
        }),
        err ? e('span', { className: 'field-error', id: 'error-' + id }, e(Icon, { name: 'alert', small: true }), err) :
          (opts.help ? e('span', { className: 'field-help' }, opts.help) : null)
      );
    }

    var stepper = e('div', { className: 'stepper', 'aria-label': 'Checkout progress' },
      steps.map(function (label, index) {
        var status = index < step ? 'complete' : (index === step ? 'current' : '');
        return e('div', { className: 'step ' + status, key: label, 'aria-current': index === step ? 'step' : undefined },
          e('span', { className: 'step-dot' }, index < step ? e(Icon, { name: 'check', small: true }) : index + 1),
          e('span', null, label)
        );
      })
    );

    var deliveryContent = e('div', null,
      e('p', { className: 'kicker' }, 'Step 2 of 4 / follow instructions'),
      e('h3', null, 'Where should we deliver?'),
      e('p', null, 'Required fields are labelled. We use this information only to demonstrate checkout feedback.'),
      e('div', { className: 'form-grid' },
        field('first', 'First name', d.first, function (v) { self.handleDeliveryChange('first', v); }, { autoComplete: 'given-name' }),
        field('last', 'Last name', d.last, function (v) { self.handleDeliveryChange('last', v); }, { autoComplete: 'family-name' }),
        field('email', 'Email address', d.email, function (v) { self.handleDeliveryChange('email', v); }, { type: 'email', full: true, autoComplete: 'email', help: 'Order updates would be sent here.' }),
        field('address', 'Street address', d.address, function (v) { self.handleDeliveryChange('address', v); }, { full: true, autoComplete: 'street-address' }),
        field('city', 'City', d.city, function (v) { self.handleDeliveryChange('city', v); }, { autoComplete: 'address-level2' }),
        e('div', { className: 'form-group' },
          e('label', { className: 'form-label', htmlFor: 'province' }, 'Province'),
          e('select', { id: 'province', className: 'field-control', value: d.province, onChange: function (ev) { self.handleDeliveryChange('province', ev.target.value); } },
            ['Ontario', 'Quebec', 'British Columbia', 'Alberta', 'Nova Scotia'].map(function (v) { return e('option', { key: v }, v); })
          )
        ),
        field('postal', 'Postal code', d.postal, function (v) { self.handleDeliveryChange('postal', v.toUpperCase()); }, { placeholder: 'K1N 6N5', autoComplete: 'postal-code' })
      ),
      e('div', { className: 'checkout-nav' },
        e('button', { className: 'btn btn-outline', onClick: function () { self.setState({ checkoutOpen: false, cartOpen: true }); } }, 'Back to bag'),
        e('button', { className: 'btn btn-primary', onClick: self.nextCheckout.bind(self) }, 'Continue to payment', e(Icon, { name: 'arrow' }))
      )
    );

    var paymentContent = e('div', null,
      e('p', { className: 'kicker' }, 'Step 3 of 4 / error prevention'),
      e('h3', null, 'Review and enter demo payment.'),
      e('p', null, 'No card will be charged or stored. Use any 16 digits, a future-looking MM/YY format, and a 3-digit CVC.'),
      e('div', { className: 'form-grid' },
        field('payName', 'Name on card', p.name, function (v) { self.handlePaymentChange('name', v); }, { full: true, autoComplete: 'cc-name' }),
        field('card', 'Card number', p.card, function (v) { self.handlePaymentChange('card', v); }, { full: true, placeholder: '4242 4242 4242 4242', autoComplete: 'cc-number' }),
        field('expiry', 'Expiry', p.expiry, function (v) { self.handlePaymentChange('expiry', v); }, { placeholder: 'MM/YY', autoComplete: 'cc-exp' }),
        field('cvc', 'Security code', p.cvc, function (v) { self.handlePaymentChange('cvc', v); }, { placeholder: '123', autoComplete: 'cc-csc' })
      ),
      e('div', { className: 'secure-note' }, e(Icon, { name: 'lock', small: true }), 'Demo payment: values are validated in the browser and never transmitted.'),
      e('div', { className: 'checkout-nav' },
        e('button', { className: 'btn btn-outline', onClick: function () { self.setState({ checkoutStep: 1, checkoutErrors: {} }); } }, 'Back to delivery'),
        e('button', { className: 'btn btn-primary', onClick: self.nextCheckout.bind(self) }, 'Confirm prototype order', e(Icon, { name: 'check' }))
      )
    );

    var confirmationContent = e('div', { className: 'confirmation' },
      e('div', { className: 'success-mark' }, e(Icon, { name: 'check', large: true })),
      e('p', { className: 'kicker' }, 'Step 4 of 4 / complete'),
      e('h3', null, 'Your rotation is confirmed.'),
      e('p', { className: 'muted' }, 'No real order or payment was created. The confirmation demonstrates clear status, next steps, and retained order details.'),
      e('span', { className: 'order-number' }, this.state.orderNumber),
      e('div', { className: 'confirmation-grid' },
        e('div', { className: 'confirmation-item' }, e('span', null, 'Delivery to'), e('strong', null, d.first + ' ' + d.last + ', ' + d.city)),
        e('div', { className: 'confirmation-item' }, e('span', null, 'Estimated total'), e('strong', null, money(total))),
        e('div', { className: 'confirmation-item' }, e('span', null, 'Next step'), e('strong', null, 'Confirmation email summary'))
      ),
      e('div', { className: 'hero-actions', style: { justifyContent: 'center' } },
        e('button', { className: 'btn btn-primary', onClick: function () { self.closeCheckout(); setTimeout(function () { document.getElementById('survey').scrollIntoView({ behavior: 'smooth' }); }, 50); } }, 'Share 30-second feedback'),
        e('button', { className: 'btn btn-outline', onClick: self.closeCheckout.bind(self) }, 'Continue browsing')
      )
    );

    var mainContent = step === 1 ? deliveryContent : (step === 2 ? paymentContent : confirmationContent);

    var orderSummary = e('aside', { className: 'checkout-summary', 'aria-label': 'Order summary' },
      e('h3', null, 'Order summary'),
      details.map(function (item) {
        return e('div', { className: 'mini-order-item', key: item.key },
          e('img', { src: item.product.image, alt: '' }),
          e('div', null, e('strong', null, item.product.name), e('span', null, item.color + ' / ' + item.size + ' / Qty ' + item.qty)),
          e('strong', null, money(item.product.price * item.qty))
        );
      }),
      e('div', { className: 'cart-totals' },
        e('div', { className: 'total-row' }, e('span', null, 'Subtotal'), e('strong', null, money(subtotal))),
        e('div', { className: 'total-row' }, e('span', null, 'Delivery'), e('strong', null, shipping === 0 ? 'Complimentary' : money(shipping))),
        e('div', { className: 'total-row grand' }, e('span', null, 'Total'), e('span', null, money(total)))
      ),
      step < 3 ? e('div', { className: 'secure-note' }, e(Icon, { name: 'eye', small: true }), 'Recognition over recall: products and totals remain visible.') : null
    );

    return e(React.Fragment || 'div', null,
      e('div', { className: 'overlay' }),
      e('div', { className: 'modal-shell' },
        e('section', { className: 'modal-card checkout-card', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'checkout-title' },
          e('div', { className: 'modal-header' },
            e('h2', { id: 'checkout-title' }, step === 3 ? 'Order confirmation' : 'Secure prototype checkout'),
            e('button', { className: 'btn btn-outline btn-icon', onClick: this.closeCheckout.bind(this), 'aria-label': 'Close checkout' }, e(Icon, { name: 'close' }))
          ),
          stepper,
          e('div', { className: 'modal-body checkout-layout' }, e('div', { className: 'checkout-main' }, mainContent), orderSummary)
        )
      )
    );
  };

  App.prototype.renderMobileFilters = function () {
    if(!this.state.mobileFilters)return null;var self=this;
    return e(React.Fragment || 'div',null,e('div',{className:'overlay',onClick:function(){self.setState({mobileFilters:false});}}),e('aside',{className:'drawer mobile-filter-drawer',role:'dialog','aria-modal':'true','aria-label':'Mobile product filters'},e('div',{className:'drawer-header'},e('h2',null,'Filter products'),e('button',{className:'btn btn-outline btn-icon',onClick:function(){self.setState({mobileFilters:false});},'aria-label':'Close filters'},e(Icon,{name:'close'}))),e('div',{className:'drawer-body',style:{padding:0}},this.renderFilterPanel(true))));
  };

  App.prototype.renderToast = function () {
    var t=this.state.toast;if(!t)return null;var self=this;
    return e('div',{className:'toast-region','aria-live':'polite'},e('div',{className:'toast'},e(Icon,{name:'check'}),e('div',{className:'toast-copy'},e('strong',null,t.title),e('span',null,t.message)),t.actionLabel?e('button',{type:'button',onClick:function(){if(t.action)t.action();self.setState({toast:null});}},t.actionLabel):e('button',{type:'button','aria-label':'Dismiss notification',onClick:function(){self.setState({toast:null});}},e(Icon,{name:'close',small:true}))));
  };

  App.prototype.render = function () {
    return e('div',null,this.renderHeader(),this.renderHero(),this.renderPresets(),this.renderShop(),this.renderValueSection(),this.renderReviews(),this.renderSystemImage(),this.renderHelp(),this.renderSupport(),this.renderSurvey(),this.renderFooter(),this.renderCartDrawer(),this.renderProductModal(),this.renderSizeGuide(),this.renderCheckout(),this.renderMobileFilters(),this.renderToast());
  };

  ReactDOM.render(e(App), document.getElementById('root'));
})();
