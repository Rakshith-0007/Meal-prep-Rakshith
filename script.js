/* ========================================================
   FUELPREP — App Logic
   Navigation with transitions, filtering, food logging, 
   recipe modals, page animations
   ======================================================== */

(function () {
  'use strict';

  // ── RECIPE DATA ──
  const recipes = {
    paneer: {
      title: 'Paneer Bhurji & Multigrain Roti',
      time: '25 min', servings: '2',
      ingredients: ['250g Paneer (cottage cheese), crumbled','1 medium Onion, finely chopped','2 medium Tomatoes, chopped','1 Bell pepper (capsicum), diced','2 Green chilies, chopped','1 tsp Cumin seeds','½ tsp Turmeric powder','1 tsp Red chili powder','1 tsp Garam masala','2 tbsp Oil (mustard or olive)','Salt to taste','Fresh coriander for garnish','4 Multigrain rotis (store-bought or homemade)'],
      steps: ['Heat oil in a pan. Add cumin seeds and let them splutter.','Add chopped onions and sauté until golden brown (3-4 mins).','Add green chilies, tomatoes, and bell pepper. Cook until tomatoes are soft (3 mins).','Add turmeric, red chili powder, and salt. Mix well.','Add crumbled paneer and gently mix. Cook on medium heat for 5 minutes.','Sprinkle garam masala, garnish with fresh coriander.','Serve hot with multigrain rotis.'],
      grocery: ['Paneer 250g','Onion 1pc','Tomatoes 2pcs','Bell pepper 1pc','Green chilies 2pcs','Cumin seeds','Turmeric','Red chili powder','Garam masala','Oil','Coriander 1 bunch','Multigrain atta 250g']
    },
    chicken: {
      title: 'Chicken Tikka & Quinoa Pilaf',
      time: '40 min', servings: '2',
      ingredients: ['400g Chicken breast, cut into cubes','½ cup Thick yogurt (curd)','1 tbsp Ginger-garlic paste','1 tsp Red chili powder','1 tsp Turmeric powder','1 tbsp Tikka masala','1 tbsp Lemon juice','1 cup Quinoa','½ cup Green peas','1 Onion, sliced','2 tbsp Oil','Salt to taste','Mint chutney for serving'],
      steps: ['Marinate chicken with yogurt, ginger-garlic paste, all spices, lemon juice, and salt. Refrigerate for 30 min.','Rinse quinoa. Boil 2 cups water, add quinoa, cover, and simmer for 15 min until fluffy.','Sauté onion in oil until golden. Add green peas, cook 2 min. Mix into quinoa.','Cook marinated chicken on a grill pan, 4-5 min each side until charred.','Alternatively, bake at 220°C for 20 minutes turning once.','Plate the quinoa pilaf, arrange chicken tikka on top.','Serve with mint chutney and lemon wedges.'],
      grocery: ['Chicken breast 400g','Yogurt/Curd 500g','Ginger-garlic paste','Red chili powder','Turmeric','Tikka masala','Lemons 3pcs','Quinoa 250g','Green peas 200g','Onion 1pc','Oil','Mint chutney']
    },
    dal: {
      title: 'Dal Tadka & Grilled Masala Fish',
      time: '35 min', servings: '2',
      ingredients: ['1 cup Toor dal (yellow lentils)','1 Onion, chopped','2 Tomatoes, chopped','4 Garlic cloves, sliced','1 tsp Cumin seeds','2 Dried red chilies','½ tsp Turmeric','1 tbsp Ghee or oil','400g Fish fillets (Basa or Surmai)','1 tsp Red chili powder','½ tsp Garam masala','1 tbsp Lemon juice','1 tbsp Ginger-garlic paste','Salt to taste','Fresh coriander'],
      steps: ['Wash dal and pressure cook with turmeric and 2.5 cups water for 3-4 whistles. Mash gently.','For tadka: Heat ghee, add cumin seeds, dried red chilies, and sliced garlic. Fry until golden.','Add onions, cook until brown. Add tomatoes and cook until mushy. Pour tadka into cooked dal.','Mix ginger-garlic paste, red chili powder, garam masala, lemon juice, salt for fish marinade.','Coat fish fillets with masala. Marinate 10 minutes.','Grill or pan-fry fish on medium-high heat, 4 min each side.','Serve dal in a bowl with grilled fish. Garnish with coriander and lemon.'],
      grocery: ['Toor dal 250g','Onion 1pc','Tomatoes 2pcs','Garlic 1 bulb','Cumin seeds','Dried red chilies','Turmeric','Ghee or oil','Fish fillets 400g','Red chili powder','Garam masala','Lemons 2pcs','Ginger-garlic paste','Coriander 1 bunch']
    },
    chole: {
      title: 'Chole Bhature & Sweet Lassi',
      time: '50 min', servings: '2',
      ingredients: ['1.5 cups Kabuli chana (chickpeas), soaked overnight','2 Onions, finely chopped','3 Tomatoes, pureed','1 tbsp Ginger-garlic paste','2 tsp Chole masala','1 tsp Cumin seeds','1 tsp Red chili powder','½ tsp Turmeric','1 Tea bag (for dark color)','2 cups Maida (all-purpose flour) for bhature','½ cup Yogurt','1 tsp Baking powder','Oil for deep frying','For Lassi: 1 cup thick curd, 2 tbsp sugar, cardamom'],
      steps: ['Pressure cook soaked chickpeas with salt, turmeric, and a tea bag for 5-6 whistles.','Heat oil, add cumin seeds. Add onions and cook until dark golden (7-8 mins).','Add ginger-garlic paste, cook 1 min. Add tomato puree, cook until oil separates.','Add spice powders and chole masala. Cook 2 mins. Add chickpeas and 1 cup water. Simmer 15 mins.','For bhature: Mix maida, yogurt, baking powder, salt, water to form soft dough. Rest 30 min.','Roll into circles and deep fry until puffed and golden.','Blend yogurt, sugar, cardamom, and ice for lassi. Serve with hot chole and bhature.'],
      grocery: ['Kabuli chana 300g','Onions 2pcs','Tomatoes 3pcs','Ginger-garlic paste','Chole masala','Cumin seeds','Red chili powder','Turmeric','Tea bags','Maida 500g','Yogurt/Curd 500g','Baking powder','Oil for frying','Sugar','Cardamom']
    },
    egg: {
      title: 'Egg Bhurji & Millet Roti',
      time: '15 min', servings: '2',
      ingredients: ['6 Eggs','1 medium Onion, finely chopped','1 Tomato, chopped','2 Green chilies, chopped','½ tsp Turmeric','½ tsp Red chili powder','½ tsp Cumin powder','2 tbsp Oil or butter','Salt and pepper to taste','Fresh coriander for garnish','4 Millet rotis (bajra or jowar)'],
      steps: ['Beat eggs lightly with salt, turmeric, and pepper.','Heat oil/butter. Sauté onions and green chilies 2 minutes.','Add tomatoes and cook 1 minute.','Pour beaten eggs. Scramble on medium heat.','Add red chili powder and cumin. Cook until set but moist (2-3 mins).','Garnish with fresh coriander.','Serve with warm millet rotis.'],
      grocery: ['Eggs 6pcs','Onion 1pc','Tomato 1pc','Green chilies','Turmeric','Red chili powder','Cumin powder','Butter or oil','Coriander 1 bunch','Millet flour 500g']
    }
  };

  // ── STATE ──
  let totalCal = 0, totalPro = 0, totalCarb = 0, totalFat = 0;
  let loggedMeals = [];

  // ── DOM ──
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menu-btn');
  const navItems = document.querySelectorAll('.nav-item[href]');
  const sections = document.querySelectorAll('.page-section');
  const filterTabs = document.querySelectorAll('.tab');
  const mealCards = document.querySelectorAll('.meal-card');
  const recipeModal = document.getElementById('recipe-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const quicklogModal = document.getElementById('quicklog-modal');
  const quicklogClose = document.getElementById('quicklog-close');
  const quicklogBtn = document.getElementById('quick-log-btn');
  const logForm = document.getElementById('log-form');
  const quicklogForm = document.getElementById('quicklog-form');

  // ── SIDEBAR TOGGLE ──
  menuBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
  document.addEventListener('click', (e) => {
    if (window.innerWidth < 768 && sidebar.classList.contains('open')) {
      if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    }
  });

  // ── PAGE NAVIGATION WITH TRANSITION ──
  function switchPage(targetId) {
    const currentSection = document.querySelector('.page-section.active-section');
    const targetSection = document.getElementById(targetId);
    if (!targetSection || currentSection === targetSection) return;

    // Fade out current
    if (currentSection) {
      currentSection.style.animation = 'pageOut .25s ease forwards';
      setTimeout(() => {
        currentSection.classList.remove('active-section');
        currentSection.style.animation = '';

        // Show new section with animation
        targetSection.classList.add('active-section');
        targetSection.style.animation = 'pageIn .4s cubic-bezier(.22,1,.36,1)';

        // Re-animate child cards
        reanimateCards(targetSection);
      }, 200);
    } else {
      targetSection.classList.add('active-section');
    }
  }

  // Re-trigger card animations when switching pages
  function reanimateCards(section) {
    const cards = section.querySelectorAll('.stat-card, .meal-card');
    cards.forEach((card, i) => {
      card.style.animation = 'none';
      card.offsetHeight; // force reflow
      card.style.animation = `cardPop .5s cubic-bezier(.22,1,.36,1) ${i * 0.06}s forwards`;
    });
  }

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = item.getAttribute('href').substring(1);

      // Update active nav with animation
      navItems.forEach(n => {
        n.classList.remove('active');
        n.style.transform = '';
      });
      item.classList.add('active');

      // Bounce animation on the clicked nav item
      item.style.transform = 'scale(0.95)';
      setTimeout(() => {
        item.style.transform = 'scale(1)';
      }, 150);

      // Switch page with transition
      switchPage(targetId);

      // Close sidebar on mobile
      if (window.innerWidth < 768) sidebar.classList.remove('open');
    });
  });

  // ── FILTER TABS ──
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;

      mealCards.forEach((card, i) => {
        const cat = card.dataset.category || '';
        const show = filter === 'all' || cat.includes(filter);

        if (show) {
          card.style.display = 'flex';
          card.style.animation = 'none';
          card.offsetHeight;
          card.style.animation = `cardPop .4s cubic-bezier(.22,1,.36,1) ${i * 0.05}s forwards`;
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ── RECIPE MODAL ──
  window.showRecipeModal = function(key) {
    const r = recipes[key];
    if (!r) return;
    modalBody.innerHTML = `
      <div class="recipe-header">
        <h2 class="recipe-title">${r.title}</h2>
        <div style="display:flex;gap:16px;color:#71717a;font-size:.85rem;margin-top:.5rem;">
          <span>⏱ ${r.time}</span><span>🍽 ${r.servings} servings</span>
        </div>
      </div>
      <h4 class="recipe-section-title">🛒 Grocery List</h4>
      <ul class="recipe-ingredients">${r.grocery.map(g => `<li>${g}</li>`).join('')}</ul>
      <h4 class="recipe-section-title">📝 Ingredients</h4>
      <ul class="recipe-ingredients">${r.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
      <h4 class="recipe-section-title">👨‍🍳 How to Cook</h4>
      <ol class="recipe-steps">${r.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    `;
    recipeModal.classList.add('active');
  };
  modalClose.addEventListener('click', () => recipeModal.classList.remove('active'));
  recipeModal.addEventListener('click', (e) => { if (e.target === recipeModal) recipeModal.classList.remove('active'); });

  // ── QUICK LOG MODAL ──
  quicklogBtn.addEventListener('click', () => quicklogModal.classList.add('active'));
  quicklogClose.addEventListener('click', () => quicklogModal.classList.remove('active'));
  quicklogModal.addEventListener('click', (e) => { if (e.target === quicklogModal) quicklogModal.classList.remove('active'); });

  // ── LOG MEAL ──
  function logMeal(name, cal, pro, carb, fat) {
    cal = parseInt(cal) || 0; pro = parseInt(pro) || 0;
    carb = parseInt(carb) || 0; fat = parseInt(fat) || 0;
    totalCal += cal; totalPro += pro; totalCarb += carb; totalFat += fat;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    loggedMeals.push({ name, cal, pro, carb, fat, time: timeStr });
    updateDashboard();
    updateLoggedMeals();
  }

  function updateDashboard() {
    document.getElementById('stat-cal').textContent = totalCal.toLocaleString();
    document.getElementById('stat-pro').textContent = totalPro + 'g';
    document.getElementById('stat-carb').textContent = totalCarb + 'g';
    document.getElementById('stat-fat').textContent = totalFat + 'g';
    document.getElementById('cal-bar').style.width = Math.min(100, (totalCal / 2200) * 100) + '%';
    document.getElementById('pro-bar').style.width = Math.min(100, (totalPro / 150) * 100) + '%';
    document.getElementById('carb-bar').style.width = Math.min(100, (totalCarb / 250) * 100) + '%';
    document.getElementById('fat-bar').style.width = Math.min(100, (totalFat / 70) * 100) + '%';
  }

  function updateLoggedMeals() {
    const container = document.getElementById('logged-meals');
    const emptyState = document.getElementById('empty-log');
    if (loggedMeals.length === 0) { if (emptyState) emptyState.style.display = 'block'; return; }
    if (emptyState) emptyState.style.display = 'none';
    container.innerHTML = loggedMeals.map(m => `
      <div class="logged-meal-item">
        <div>
          <div class="lm-name">${m.name}</div>
          <div class="lm-macros">
            <span>${m.cal} kcal</span><span>${m.pro}g protein</span><span>${m.carb}g carbs</span><span>${m.fat}g fat</span>
          </div>
        </div>
        <span class="lm-time">${m.time}</span>
      </div>
    `).join('');
  }

  // Log buttons on meal cards
  document.querySelectorAll('.log-meal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      logMeal(btn.dataset.name, btn.dataset.cal, btn.dataset.pro, btn.dataset.carb, btn.dataset.fat);
      btn.textContent = '✓ Logged!';
      btn.style.borderColor = '#a78bfa';
      btn.style.color = '#a78bfa';
      setTimeout(() => { btn.textContent = '+ Log This'; btn.style.borderColor = ''; btn.style.color = ''; }, 2000);
    });
  });

  // Custom log form
  logForm.addEventListener('submit', (e) => {
    e.preventDefault();
    logMeal(document.getElementById('log-name').value, document.getElementById('log-cal').value, document.getElementById('log-pro').value, document.getElementById('log-carb').value, document.getElementById('log-fat').value);
    logForm.reset();
    navItems.forEach(n => n.classList.remove('active'));
    document.getElementById('nav-dashboard').classList.add('active');
    switchPage('dashboard');
  });

  // Quick log form
  quicklogForm.addEventListener('submit', (e) => {
    e.preventDefault();
    logMeal(document.getElementById('ql-name').value, document.getElementById('ql-cal').value, document.getElementById('ql-pro').value, document.getElementById('ql-carb').value, document.getElementById('ql-fat').value);
    quicklogForm.reset();
    quicklogModal.classList.remove('active');
  });

  // Grocery checkboxes
  document.querySelectorAll('.grocery-list input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
      const label = cb.closest('label');
      label.style.textDecoration = cb.checked ? 'line-through' : 'none';
      label.style.color = cb.checked ? '#3f3f46' : '';
    });
  });
  document.getElementById('clear-grocery').addEventListener('click', () => {
    document.querySelectorAll('.grocery-list input[type="checkbox"]').forEach(cb => {
      cb.checked = false;
      const label = cb.closest('label');
      label.style.textDecoration = 'none'; label.style.color = '';
    });
  });

  // Escape closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { recipeModal.classList.remove('active'); quicklogModal.classList.remove('active'); }
  });

})();
