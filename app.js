// Change this once to rebrand the demo.
    const RESTAURANT_NAME = "مطعم تجريبي";
    const DELIVERY_FEE = 20;
    const FOOD_IMAGES = {
      crepe:"https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=960&q=82",
      paneh:"https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=960&q=82",
      shawarma:"https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=960&q=82",
      chicken:"https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=960&q=82",
      meat:"https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=960&q=82",
      grill:"https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=960&q=82",
      pie:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=960&q=82",
      cheese:"https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=960&q=82",
      fries:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=960&q=82",
      sauce:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=960&q=82",
      pepper:"https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=960&q=82",
      pickles:"https://images.unsplash.com/photo-1534067783941-51c9c23ecfd1?auto=format&fit=crop&w=960&q=82",
      soda:"https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=960&q=82",
      water:"https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=960&q=82"
    };
    const MENU = [
      { id:"crepe-paneh", name:"كريب فراخ بانيه", category:"crepes", group:"الكريبات", description:"فراخ بانيه مقرمشة، جبنة سايحة وخس فريش.", price:95, emoji:"🌯", image:FOOD_IMAGES.paneh, stamp:"الأكثر طلبًا", bg:"linear-gradient(135deg,#f1c789,#bd683a)" },
      { id:"crepe-shawarma", name:"كريب شاورما سوري", category:"crepes", group:"الكريبات", description:"شاورما فراخ متبّلة على أصولها، تومية بيتي ومخلل.", price:105, emoji:"🌯", image:FOOD_IMAGES.shawarma, stamp:"خلطة البيت", bg:"linear-gradient(135deg,#e9bd7a,#a94c32)" },
      { id:"crepe-zinger", name:"كريب زنجر", category:"crepes", group:"الكريبات", description:"زنجر حراق ومقرمش، ومعاه صوص رانش.", price:100, emoji:"🌮", image:FOOD_IMAGES.chicken, stamp:"حار ومقرمش", bg:"linear-gradient(135deg,#f4c274,#ce5738)" },
      { id:"crepe-sogok", name:"كريب سجق / كبدة", category:"crepes", group:"الكريبات", description:"سجق شرقي أو كبدة إسكندراني سخنة مع الفلفل.", price:90, emoji:"🌯", image:FOOD_IMAGES.grill, stamp:"طعم إسكندراني", bg:"linear-gradient(135deg,#dfa477,#9e4632)" },
      { id:"crepe-cheese", name:"كريب ميكس جبن", category:"crepes", group:"الكريبات", description:"موزاريلا وشيدر ورومي.. جبنة سايحة من الآخر.", price:85, emoji:"🧀", image:FOOD_IMAGES.cheese, stamp:"جبنة زيادة", bg:"linear-gradient(135deg,#f7d780,#dc9a3e)" },
      { id:"crepe-crunchy", name:"كريب سوبر كرانشي", category:"crepes", group:"الكريبات", description:"فراخ كرانشي وبطاطس وصوص شيدر يخليك تكمل للآخر.", price:110, emoji:"🌯", image:FOOD_IMAGES.chicken, stamp:"قرمشة زيادة", bg:"linear-gradient(135deg,#eec17c,#bb4b2d)" },
      { id:"shawarma-chicken", name:"ساندوتش شاورما فراخ سوري", category:"shawarma", group:"الشاورما والسوري", description:"شاورما فراخ سخنة في عيش سوري، مع تومية ومخلل.", price:75, emoji:"🥙", image:FOOD_IMAGES.shawarma, stamp:"عيش سوري", bg:"linear-gradient(135deg,#edd2a4,#a84f38)" },
      { id:"shawarma-meat", name:"ساندوتش شاورما لحمة", category:"shawarma", group:"الشاورما والسوري", description:"شرائح لحمة شاورما طرية مع طحينة وبقدونس.", price:95, emoji:"🥙", image:FOOD_IMAGES.meat, stamp:"لحمة بلدي", bg:"linear-gradient(135deg,#e7bd90,#8d4636)" },
      { id:"shawarma-arabi", name:"وجبة عربي شاورما", category:"shawarma", group:"الشاورما والسوري", description:"وجبة شاورما فراخ ومعاها بطاطس ومخلل وتومية على جنب.", price:145, emoji:"🍽️", image:FOOD_IMAGES.meat, stamp:"وجبة كاملة", bg:"linear-gradient(135deg,#e9c483,#bb5638)" },
      { id:"shawarma-pie", name:"فطيرة شاورما", category:"shawarma", group:"الشاورما والسوري", description:"فطيرة طالعة من الفرن، محشية شاورما وموزاريلا.", price:115, emoji:"🥙", image:FOOD_IMAGES.pie, stamp:"طالعة من الفرن", bg:"linear-gradient(135deg,#f2d594,#c57b43)" },
      { id:"syrian-fries", name:"بطاطس سوري", category:"shawarma", group:"الشاورما والسوري", description:"بطاطس محمرة ومقرمشة، عليها كاتشب ومايونيز وصوص سوري.", price:50, emoji:"🍟", image:FOOD_IMAGES.fries, stamp:"مقرمشة", bg:"linear-gradient(135deg,#f6d47f,#d4893d)" },
      { id:"kebda-sandwich", name:"ساندوتش كبدة إسكندراني", category:"kebda", group:"الكبدة والسجق", description:"كبدة إسكندراني بتتبيلتها المظبوطة وفلفل على كيفك.", price:65, emoji:"🥪", image:FOOD_IMAGES.meat, stamp:"إسكندراني أصلي", bg:"linear-gradient(135deg,#e3a978,#983d2d)" },
      { id:"sogok-sandwich", name:"ساندوتش سجق شرقي", category:"kebda", group:"الكبدة والسجق", description:"سجق بلدي متحمّر حلو مع فلفل وبصل.", price:70, emoji:"🌭", image:FOOD_IMAGES.grill, stamp:"سجق بلدي", bg:"linear-gradient(135deg,#e9ac78,#9b442f)" },
      { id:"kebda-plate", name:"طبق كبدة بالمخلل", category:"kebda", group:"الكبدة والسجق", description:"طبق كبدة سخن، ومعاه عيش بلدي ومخلل بيتي.", price:110, emoji:"🍲", image:FOOD_IMAGES.meat, stamp:"طبق على الأصول", bg:"linear-gradient(135deg,#e3b688,#a34a34)" },
      { id:"hawawshi", name:"حواوشي إسكندراني", category:"kebda", group:"الكبدة والسجق", description:"عيش متبّل ومحشي لحمة مفرومة.. طالع من الفرن سخن.", price:85, emoji:"🥙", image:FOOD_IMAGES.pie, stamp:"طالعة من الفرن", bg:"linear-gradient(135deg,#e6bc88,#a74a32)" },
      { id:"garlic", name:"تومية", category:"extras", group:"الإضافات والصوصات", description:"تومية بيتي كريمي، خديها جنب الساندوتش.", price:10, emoji:"🧄", image:FOOD_IMAGES.sauce, stamp:"صوص بيتي", bg:"linear-gradient(135deg,#f1e6c6,#d4b880)" },
      { id:"cheddar", name:"صوص شيدر", category:"extras", group:"الإضافات والصوصات", description:"شيدر دافي وغني.. يظبطلك أي طلب.", price:15, emoji:"🧀", image:FOOD_IMAGES.cheese, stamp:"إضافة", bg:"linear-gradient(135deg,#f7d578,#d49128)" },
      { id:"mozzarella", name:"موزاريلا زيادة", category:"extras", group:"الإضافات والصوصات", description:"عايز جبنة أكتر؟ نزودلك موزاريلا سايحة.", price:20, emoji:"🧀", image:FOOD_IMAGES.cheese, stamp:"إضافة", bg:"linear-gradient(135deg,#f4e3b4,#e2bf72)" },
      { id:"jalapeno", name:"هالبينو", category:"extras", group:"الإضافات والصوصات", description:"هالبينو حراق للّي بيحبها سخنة.", price:12, emoji:"🌶️", image:FOOD_IMAGES.pepper, stamp:"حار", bg:"linear-gradient(135deg,#b8c982,#66884a)" },
      { id:"fries-side", name:"بطاطس", category:"extras", group:"الإضافات والصوصات", description:"بطاطس دهبي ومقرمشة، على طول من القلاية.", price:35, emoji:"🍟", image:FOOD_IMAGES.fries, stamp:"إضافة", bg:"linear-gradient(135deg,#f6d47f,#d4893d)" },
      { id:"pickles", name:"مخلل", category:"extras", group:"الإضافات والصوصات", description:"مخلل خيار ولفت بيتي يفتح النفس.", price:8, emoji:"🥒", image:FOOD_IMAGES.pickles, stamp:"إضافة", bg:"linear-gradient(135deg,#c1d69a,#718d50)" },
      { id:"tahina", name:"طحينة", category:"extras", group:"الإضافات والصوصات", description:"طحينة كريمي تليق على الكبدة والسجق.", price:10, emoji:"🥣", image:FOOD_IMAGES.sauce, stamp:"صوص بيتي", bg:"linear-gradient(135deg,#eee0c2,#bba277)" },
      { id:"cola", name:"بيبسي / كولا", category:"drinks", group:"المشروبات", description:"مشروب غازي ساقع.. اكتب بيبسي ولا كولا في الملاحظات.", price:20, emoji:"🥤", image:FOOD_IMAGES.soda, stamp:"ساقع", bg:"linear-gradient(135deg,#daa18a,#85372e)" },
      { id:"seven", name:"سفن", category:"drinks", group:"المشروبات", description:"سفن ساقع ومنعش.", price:20, emoji:"🥤", image:FOOD_IMAGES.soda, stamp:"ساقع", bg:"linear-gradient(135deg,#d9e3a0,#7d9a53)" },
      { id:"water", name:"مية", category:"drinks", group:"المشروبات", description:"زجاجة مية معدنية ساقعة.", price:10, emoji:"💧", image:FOOD_IMAGES.water, stamp:"ساقعة", bg:"linear-gradient(135deg,#c5e0e5,#6ea9b7)" }
    ];
    const EXTRAS = [
      { id:"mozzarella", label:"جبنة موزاريلا زيادة", price:20 },
      { id:"garlic", label:"تومية", price:10 },
      { id:"cheddar", label:"صوص شيدر", price:15 },
      { id:"jalapeno", label:"هالبينو", price:12 },
      { id:"tahina", label:"طحينة", price:10 },
      { id:"spicy", label:"حار / سبايسي", price:0 },
      { id:"no-pickle", label:"بدون مخلل", price:0 }
    ];
    const ITEM_ADDONS = {
      "crepe-paneh":["mozzarella","cheddar","spicy","jalapeno"],
      "crepe-shawarma":["mozzarella","garlic","cheddar","spicy","jalapeno","no-pickle"],
      "crepe-zinger":["mozzarella","cheddar","spicy","jalapeno"],
      "crepe-sogok":["mozzarella","cheddar","spicy","jalapeno"],
      "crepe-cheese":["mozzarella","cheddar","jalapeno"],
      "crepe-crunchy":["mozzarella","cheddar","spicy","jalapeno"],
      "shawarma-chicken":["garlic","mozzarella","spicy","jalapeno","no-pickle"],
      "shawarma-meat":["tahina","spicy","jalapeno"],
      "shawarma-arabi":["garlic","cheddar","spicy","jalapeno","no-pickle"],
      "shawarma-pie":["mozzarella","cheddar","garlic","spicy","jalapeno"],
      "syrian-fries":["cheddar","garlic","spicy","jalapeno"],
      "kebda-sandwich":["tahina","spicy","jalapeno"],
      "sogok-sandwich":["tahina","spicy","jalapeno"],
      "kebda-plate":["tahina","spicy","jalapeno","no-pickle"],
      "hawawshi":["mozzarella","cheddar","spicy","jalapeno"]
    };
    const CATEGORY_LABELS = { all:"الكل", crepes:"الكريبات", shawarma:"الشاورما والسوري", kebda:"الكبدة والسجق", extras:"الإضافات والصوصات", drinks:"المشروبات" };
    const STORAGE_KEY = "sham-demo-v1";
    const ORDER_STAGES = [
      { id:"received", label:"تم استلام الطلب", customerLabel:"يتم التحضير", short:"استلام", message:"استلم المطعم طلبك وبيجهز الطلب دلوقتي.", action:"أكد الاستلام" },
      { id:"preparing", label:"طلبك بيجهز", customerLabel:"يتم التحضير", short:"تحضير", message:"طلبك بيتجهز دلوقتي جوه المطعم.", action:"جهز" },
      { id:"ready", label:"طلبك جاهز", customerLabel:"يتم التوصيل", short:"توصيل", message:"طلبك جهّز وخرج قريب للتوصيل.", action:"في الطريق" },
      { id:"on_the_way", label:"طلبك في الطريق", customerLabel:"يتم التوصيل", short:"في الطريق", message:"طلبك خرج من المطعم وبقى في الطريق ليك.", action:"تم التسليم" },
      { id:"delivered", label:"تم التسليم", customerLabel:"تم التوصيل", short:"تم التوصيل", message:"طلبك اتسلّم. بالهنا والشفا!", action:null }
    ];
    const $ = (selector, root=document) => root.querySelector(selector);
    const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
    let activeCategory = "all";
    let selectedItem = null;
    let toastTimer;
    let appState = loadState();

    function loadState() {
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        return {
          cart: Array.isArray(saved.cart) ? saved.cart : [],
          orders: Array.isArray(saved.orders) ? saved.orders : [],
          nextOrder: Number.isInteger(saved.nextOrder) ? saved.nextOrder : 1042
        };
      } catch (error) {
        console.warn("Could not read the saved demo order state.", error);
        return { cart: [], orders: [], nextOrder: 1042 };
      }
    }
    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); }
      catch (error) { console.warn("Could not save the demo order state.", error); }
    }
    function formatPrice(value) {
      return `${new Intl.NumberFormat("ar-EG").format(value)} <small>ج.م</small>`;
    }
    function formatPlainPrice(value) { return `${new Intl.NumberFormat("ar-EG").format(value)} ج.م`; }
    function orderStageIndex(order) {
      const index = ORDER_STAGES.findIndex(stage => stage.id === order.status);
      return index < 0 ? 0 : index;
    }
    function safeText(value) {
      return String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
    }
    function normalizeSearchText(value) {
      return String(value ?? "")
        .toLocaleLowerCase("ar")
        .normalize("NFD")
        .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
        .replace(/[أإآٱ]/g, "ا")
        .replace(/ى/g, "ي")
        .replace(/ة/g, "ه")
        .replace(/[^\p{L}\p{N}]+/gu, " ")
        .trim()
        .replace(/\s+/g, " ");
    }
    function editDistance(left, right) {
      if (Math.abs(left.length - right.length) > 2) return 3;
      const previous = Array.from({ length:right.length + 1 }, (_, index) => index);
      for (let row = 1; row <= left.length; row += 1) {
        let diagonal = previous[0];
        previous[0] = row;
        for (let column = 1; column <= right.length; column += 1) {
          const above = previous[column];
          previous[column] = Math.min(
            previous[column] + 1,
            previous[column - 1] + 1,
            diagonal + (left[row - 1] === right[column - 1] ? 0 : 1)
          );
          diagonal = above;
        }
      }
      return previous[right.length];
    }
    function matchSearchToken(queryToken, itemWords) {
      let best = 0;
      for (const word of itemWords) {
        if (word === queryToken) return 5;
        const shorterLength = Math.min(word.length, queryToken.length);
        if (shorterLength >= 2 && (word.startsWith(queryToken) || queryToken.startsWith(word))) {
          best = Math.max(best, 3.5);
          continue;
        }
        if (shorterLength >= 4) {
          const distance = editDistance(word, queryToken);
          const allowance = Math.min(word.length, queryToken.length) >= 8 ? 2 : 1;
          if (distance <= allowance) best = Math.max(best, 2.5 - distance * 0.4);
        }
      }
      return best;
    }
    function scoreMenuItem(item, queryTokens, queryText) {
      const normalizedItem = normalizeSearchText(`${item.name} ${item.description} ${item.group}`);
      const itemWords = new Set(normalizedItem.split(" "));
      const tokenScores = queryTokens.map(token => matchSearchToken(token, itemWords));
      const matchedTokens = tokenScores.filter(score => score > 0).length;
      if (!matchedTokens) return { score:0, matchedTokens:0 };
      const phraseBonus = queryText.length > 2 && normalizedItem.includes(queryText) ? 4 : 0;
      const allWordsBonus = matchedTokens === queryTokens.length ? 4 : 0;
      return {
        score:tokenScores.reduce((total, score) => total + score, 0) + phraseBonus + allWordsBonus,
        matchedTokens
      };
    }
    function renderMenu() {
      const queryText = normalizeSearchText($("#searchInput").value);
      const queryTokens = queryText.split(" ").filter(token => token.length > 1);
      const candidates = MENU
        .map((item, index) => ({ item, index, ...queryTokens.length ? scoreMenuItem(item, queryTokens, queryText) : { score:0, matchedTokens:0 } }))
        .filter(({ item }) => activeCategory === "all" || item.category === activeCategory);
      const hasFullMatch = queryTokens.length > 1 && candidates.some(result => result.matchedTokens === queryTokens.length);
      const filtered = candidates
        .filter(({ score, matchedTokens }) => !queryTokens.length || (hasFullMatch ? matchedTokens === queryTokens.length : score > 0))
        .sort((left, right) => right.score - left.score || left.index - right.index)
        .map(({ item }) => item);
      $("#menuGrid").innerHTML = filtered.length ? filtered.map((item, index) => `
        <article class="menu-card" style="--card-delay:${Math.min(index, 8) * 45}ms">
          <div class="food-visual" style="--food-bg:${item.bg}">
            <img class="food-photo" src="${item.image}" alt="${safeText(item.name)}" loading="lazy" decoding="async">
            <span class="food-stamp">${safeText(item.stamp)}</span>
            <span class="food-emoji" aria-hidden="true">${item.emoji}</span>
          </div>
          <div class="card-body">
            <h3>${safeText(item.name)}</h3><p>${safeText(item.description)}</p>
            <div class="card-bottom"><span class="price">${formatPrice(item.price)}</span>
              <button class="add-btn" data-add="${item.id}" type="button">
                <svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>زودها للسلة
              </button>
            </div>
          </div>
        </article>`).join("") : `<div class="empty-state"><b>مفيش نتائج مطابقة</b>جرّب كلمة تانية أو اختار تصنيف مختلف.</div>`;
      $$(".food-photo", $("#menuGrid")).forEach(image => image.addEventListener("error", () => {
        image.parentElement.querySelector(".food-emoji").classList.add("visible");
        image.remove();
      }, { once:true }));
      $$(".hero-photo").forEach(image => image.addEventListener("error", () => image.remove(), { once:true }));
      $$(".brand-photo").forEach(image => image.addEventListener("error", () => image.remove(), { once:true }));
      $$("[data-add]", $("#menuGrid")).forEach(button => button.addEventListener("click", () => openItemModal(button.dataset.add)));
    }
    function setCategory(category) {
      activeCategory = category;
      $$(".tab").forEach(tab => tab.classList.toggle("active", tab.dataset.category === category));
      renderMenu();
    }
    function openItemModal(id) {
      selectedItem = MENU.find(item => item.id === id);
      if (!selectedItem) return;
      $("#modalItemName").textContent = selectedItem.name;
      $("#modalItemDesc").textContent = selectedItem.description;
      $("#itemNotes").value = "";
      const availableAddons = (ITEM_ADDONS[id] || [])
        .map(addonId => EXTRAS.find(extra => extra.id === addonId))
        .filter(Boolean);
      $("#addonsHeading").hidden = availableAddons.length === 0;
      $("#optionList").hidden = availableAddons.length === 0;
      $("#optionList").innerHTML = availableAddons.map(extra => `
        <label class="option"><input type="checkbox" value="${extra.id}" data-price="${extra.price}">
          <span>${safeText(extra.label)}</span>${extra.price ? `<small>+${new Intl.NumberFormat("ar-EG").format(extra.price)} ج.م</small>` : ""}
        </label>`).join("");
      const noteHints = {
        cola:"اكتب تحب بيبسي ولا كولا",
        seven:"أي ملاحظة على المشروب",
        water:"أي ملاحظة على الطلب",
        garlic:"أي ملاحظة على الصوص",
        cheddar:"أي ملاحظة على الصوص",
        mozzarella:"أي ملاحظة على الإضافة",
        jalapeno:"أي ملاحظة على الإضافة",
        "fries-side":"أي ملاحظة على البطاطس",
        pickles:"أي ملاحظة على المخلل",
        tahina:"أي ملاحظة على الصوص"
      };
      $("#itemNotes").placeholder = noteHints[id] || "مثال: الصوص على جنب أو من غير بصل";
      $("#optionList").onchange = updateModalPrice;
      updateModalPrice();
      $("#itemModal").classList.add("open");
      $("#itemModal").setAttribute("aria-hidden", "false");
      $("#itemModal").style.visibility = "";
      $("#itemModal").style.opacity = "";
      document.body.style.overflow = "hidden";
      $("#closeItemModal").focus();
    }
    function updateModalPrice() {
      const extraPrice = $$("input:checked", $("#optionList")).reduce((total, input) => total + Number(input.dataset.price), 0);
      $("#modalPrice").textContent = formatPlainPrice((selectedItem?.price || 0) + extraPrice);
    }
    function closeItemModal() {
      const modal = $("#itemModal");
      if (modal) {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        modal.style.visibility = "hidden";
        modal.style.opacity = "0";
      }
      document.body.style.overflow = "";
    }
    function makeLineKey(itemId, extras, notes) {
      return `${itemId}|${extras.map(extra => extra.id).sort().join(",")}|${notes.trim().toLocaleLowerCase("ar")}`;
    }
    function addConfiguredItem() {
      if (!selectedItem) return;
      const extras = $$("input:checked", $("#optionList")).map(input => {
        const option = EXTRAS.find(extra => extra.id === input.value);
        return { ...option };
      });
      const notes = $("#itemNotes").value.trim();
      const key = makeLineKey(selectedItem.id, extras, notes);
      const existing = appState.cart.find(line => line.key === key);
      if (existing) existing.quantity += 1;
      else appState.cart.push({ key, itemId:selectedItem.id, name:selectedItem.name, price:selectedItem.price, category:selectedItem.group, extras, notes, quantity:1 });
      saveState();
      closeItemModal();
      requestAnimationFrame(() => closeItemModal());
      renderCart();
      showToast("اتضاف للسلة.. بالهنا والشفا!");
    }
    function extrasPrice(line) { return line.extras.reduce((sum, extra) => sum + extra.price, 0); }
    function cartSubtotal() { return appState.cart.reduce((sum, line) => sum + (line.price + extrasPrice(line)) * line.quantity, 0); }
    function itemCount() { return appState.cart.reduce((sum, line) => sum + line.quantity, 0); }
    function renderCart() {
      const countBadge = $("#cartCount");
      if (countBadge) {
        countBadge.textContent = new Intl.NumberFormat("ar-EG").format(itemCount());
        countBadge.classList.remove("bump");
        void countBadge.offsetWidth;
        countBadge.classList.add("bump");
      }
      if ($("#submitOrder")) $("#submitOrder").disabled = !appState.cart.length;
      if (!$("#cartItems")) return;
      if (!appState.cart.length) {
        $("#cartItems").innerHTML = `<div class="cart-empty"><div class="empty-icon">🛍️</div><b>لسه مجربتش حاجة!</b><span>اختار أكلك المفضل من المنيو.</span></div>`;
        $("#cartTotals").innerHTML = "";
        return;
      }
      $("#cartItems").innerHTML = appState.cart.map(line => {
        const details = [
          line.extras.length ? `إضافات: ${line.extras.map(extra => extra.label).join("، ")}` : "",
          line.notes ? `ملاحظات: ${line.notes}` : ""
        ].filter(Boolean).join("\n");
        return `<div class="cart-line">
          <div><div class="line-name">${safeText(line.name)}</div>${details ? `<div class="line-detail">${safeText(details)}</div>` : ""}</div>
          <div class="line-price">${formatPlainPrice((line.price + extrasPrice(line)) * line.quantity)}</div>
          <div class="line-actions">
            <div class="quantity" aria-label="تعديل الكمية">
              <button type="button" data-quantity="${line.key}" data-delta="1" aria-label="زيادة الكمية">+</button>
              <span>${new Intl.NumberFormat("ar-EG").format(line.quantity)}</span>
              <button type="button" data-quantity="${line.key}" data-delta="-1" aria-label="تقليل الكمية">−</button>
            </div>
            <button type="button" class="remove-btn" data-remove="${line.key}">حذف</button>
          </div></div>`;
      }).join("");
      const subtotal = cartSubtotal();
      $("#cartTotals").innerHTML = `<div class="summary">
        <div class="summary-row"><span>المجموع الفرعي</span><strong>${formatPlainPrice(subtotal)}</strong></div>
        <div class="summary-row"><span>التوصيل</span><strong>${formatPlainPrice(DELIVERY_FEE)}</strong></div>
        <div class="summary-row total"><span>الإجمالي</span><strong>${formatPlainPrice(subtotal + DELIVERY_FEE)}</strong></div>
      </div>`;
      $$("[data-quantity]", $("#cartItems")).forEach(button => button.addEventListener("click", () => changeQuantity(button.dataset.quantity, Number(button.dataset.delta))));
      $$("[data-remove]", $("#cartItems")).forEach(button => button.addEventListener("click", () => removeLine(button.dataset.remove)));
    }
    function changeQuantity(key, delta) {
      const line = appState.cart.find(item => item.key === key);
      if (!line) return;
      line.quantity += delta;
      if (line.quantity <= 0) appState.cart = appState.cart.filter(item => item.key !== key);
      saveState(); renderCart();
    }
    function removeLine(key) { appState.cart = appState.cart.filter(item => item.key !== key); saveState(); renderCart(); }
    function openCart() {
      $("#cartOverlay").classList.add("open");
      $("#cartPanel").classList.add("open");
      document.body.style.overflow = "hidden";
      $("#closeCart").focus();
    }
    function closeCart() {
      $("#cartOverlay")?.classList.remove("open");
      $("#cartPanel")?.classList.remove("open");
      if (!$("#itemModal")?.classList.contains("open") && !$("#confirmationModal")?.classList.contains("open")) document.body.style.overflow = "";
    }
    function submitOrder(event) {
      event.preventDefault();
      if (!appState.cart.length || !$("#checkoutForm").reportValidity()) return;
      const form = new FormData($("#checkoutForm"));
      const subtotal = cartSubtotal();
      const order = {
        id: `ORD-${appState.nextOrder++}`,
        name: String(form.get("name")).trim(),
        phone: String(form.get("phone")).trim(),
        address: String(form.get("address")).trim(),
        items: appState.cart.map(line => ({ ...line, extras: line.extras.map(extra => ({ ...extra })) })),
        subtotal, delivery: DELIVERY_FEE, total: subtotal + DELIVERY_FEE,
        createdAt: new Date().toISOString(), status:"received"
      };
      appState.orders.unshift(order);
      appState.cart = [];
      saveState(); renderCart(); renderOrders(); $("#checkoutForm").reset(); closeCart();
      showConfirmation(order);
    }
    function showConfirmation(order) {
      const items = order.items.map(line => `<div>${new Intl.NumberFormat("ar-EG").format(line.quantity)} × ${safeText(line.name)}</div>`).join("");
      if (!$("#confirmationContent")) {
        sessionStorage.setItem("lastOrderId", order.id);
        location.href = "tracking.html";
        return;
      }
      $("#confirmationContent").innerHTML = `
        <div class="confirm-mark"><svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <h2 id="confirmationTitle">طلبك وصل يا ${safeText(order.name)}!</h2>
        <p>طلبك وصل للمطعم.. رقم الطلب بتاعك</p><div class="order-code">#${safeText(order.id)}</div>
        <div class="confirm-summary"><b>ملخص الطلب</b>${items}<div style="border-top:1px solid var(--line);margin-top:7px;padding-top:7px"><b>الإجمالي شامل التوصيل: ${formatPlainPrice(order.total)}</b></div></div>
        <button class="primary-btn" id="confirmationDone" type="button">تابع حالة طلبك</button>`;
      $("#confirmationModal").classList.add("open"); document.body.style.overflow = "hidden";
      $("#confirmationDone").addEventListener("click", () => {
        $("#confirmationModal").classList.remove("open"); document.body.style.overflow = "";
        location.href = "tracking.html";
      });
    }
    function renderOrders() {
      if (!$("#ordersList")) return;
      const activeOrders = appState.orders.filter(order => order.status !== "delivered");
      const deliveredOrders = appState.orders.filter(order => order.status === "delivered");
      $("#ordersList").innerHTML = activeOrders.length ? activeOrders.map(order => `
        <article class="order-card">
          <div class="order-card-head"><strong>#${safeText(order.id)}</strong><span>${new Date(order.createdAt).toLocaleString("ar-EG", { dateStyle:"medium", timeStyle:"short" })}</span></div>
          <div class="order-card-body">
            <ul class="order-items">${order.items.map(line => {
              const extras = line.extras.map(extra => extra.label).join("، ");
              const notes = line.notes ? `<strong class="order-note">ملاحظة العميل: ${safeText(line.notes)}</strong>` : "";
              const details = [extras ? `<span style="color:var(--muted)">إضافات: ${safeText(extras)}</span>` : "", notes].filter(Boolean).join("<br>");
              return `<li><b>${new Intl.NumberFormat("ar-EG").format(line.quantity)} × ${safeText(line.name)}</b>${details ? `<br>${details}` : ""}</li>`;
            }).join("")}</ul>
            <div class="order-meta"><b>العميل:</b> ${safeText(order.name)} · ${safeText(order.phone)}<br><b>العنوان:</b> ${safeText(order.address)}<br><b>الدفع:</b> كاش عند الاستلام</div>
            <div class="order-total"><span>الإجمالي (شامل ${formatPlainPrice(order.delivery)} توصيل)</span><b>${formatPlainPrice(order.total)}</b></div>
            ${(() => {
              const stage = ORDER_STAGES[orderStageIndex(order)];
              return `<div class="order-status-row">
                <div class="order-status-copy"><small>حالة الطلب</small><strong>${stage.label}</strong></div>
                <button class="primary-btn order-status-btn" type="button" data-advance-order="${safeText(order.id)}" ${stage.action ? "" : "disabled"}>${stage.action || "تم تسليم الطلب ✓"}</button>
              </div>`;
            })()}
          </div>
        </article>`).join("") : `<div class="cashier-empty"><span>🧾</span>لسه مفيش طلبات شغالة دلوقتي.</div>`;
      $$("[data-advance-order]", $("#ordersList")).forEach(button => button.addEventListener("click", () => advanceOrder(button.dataset.advanceOrder)));
      if ($("#deliveredOrders")) {
        $("#deliveredOrders").innerHTML = deliveredOrders.length ? deliveredOrders.map(order => `
          <article class="order-card delivered-order">
            <div class="order-card-head"><strong>#${safeText(order.id)}</strong><span>${new Date(order.createdAt).toLocaleString("ar-EG", { dateStyle:"medium", timeStyle:"short" })}</span></div>
            <div class="order-card-body">
              <ul class="order-items">${order.items.map(line => `<li><b>${new Intl.NumberFormat("ar-EG").format(line.quantity)} × ${safeText(line.name)}</b></li>`).join("")}</ul>
              <div class="order-meta"><b>العميل:</b> ${safeText(order.name)} · ${safeText(order.phone)}<br><b>العنوان:</b> ${safeText(order.address)}</div>
              <div class="order-total"><span>الإجمالي</span><b>${formatPlainPrice(order.total)}</b></div>
              <div class="order-status-row"><div class="order-status-copy"><small>حالة الطلب</small><strong>تم التسليم ✓</strong></div></div>
            </div>
          </article>`).join("") : `<div class="cashier-empty"><span>✓</span>مفيش طلبات مسلّمة بعد.</div>`;
        $("#deliveredCount").textContent = new Intl.NumberFormat("ar-EG").format(deliveredOrders.length);
      }
      renderTracking();
    }
    function renderTracking() {
      const hasOrders = appState.orders.length > 0;
      if ($("#trackingSection")) $("#trackingSection").hidden = !hasOrders;
      if ($("#trackingToggle")) $("#trackingToggle").hidden = !hasOrders;
      if (!hasOrders) {
        $("#trackingList").innerHTML = "";
        return;
      }
      $("#trackingList").innerHTML = [...appState.orders].sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt)).map(order => {
        const stageIndex = orderStageIndex(order);
        const stage = ORDER_STAGES[stageIndex];
        const customerStageIndex = stage.customerLabel === "يتم التحضير" ? 0 : stage.customerLabel === "يتم التوصيل" ? 1 : 2;
        const customerStages = ["يتم التحضير", "يتم التوصيل", "تم التوصيل"];
        const progress = customerStages.map((_, index) => `<span class="${index < customerStageIndex ? "complete" : index === customerStageIndex ? "current" : ""}" aria-hidden="true"></span>`).join("");
        const labels = customerStages.map((label, index) => `<span class="${index === customerStageIndex ? "current" : ""}">${label}</span>`).join("");
        return `<article class="tracking-card">
          <div class="tracking-card-head">
            <div><h3>طلب #${safeText(order.id)}</h3><time>${new Date(order.createdAt).toLocaleString("ar-EG", { dateStyle:"medium", timeStyle:"short" })}</time></div>
            <strong class="tracking-total">${formatPlainPrice(order.total)}</strong>
          </div>
          <span class="tracking-status">${stage.customerLabel}</span>
          <div class="tracking-progress" role="img" aria-label="تقدم الطلب: ${stage.customerLabel}">${progress}</div>
          <div class="tracking-labels" aria-hidden="true">${labels}</div>
          <p class="tracking-message">${stage.message}</p>
        </article>`;
      }).join("");
    }
    function advanceOrder(orderId) {
      const order = appState.orders.find(item => item.id === orderId);
      if (!order) return;
      const nextStage = ORDER_STAGES[orderStageIndex(order) + 1];
      if (!nextStage) return;
      order.status = nextStage.id;
      order.updatedAt = new Date().toISOString();
      saveState();
      renderOrders();
      showToast(`تم تحديث حالة الطلب: ${nextStage.label}`);
    }
    function showToast(message) {
      $("#toast").textContent = message; $("#toast").classList.add("show");
      clearTimeout(toastTimer); toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 2300);
    }
    function toggleCashier() {
      const enabled = document.body.classList.toggle("cashier-mode");
      $("#cashierToggle span").textContent = enabled ? "العودة للمنيو" : "شاشة الكاشير";
      $("#cashierToggle").setAttribute("aria-label", enabled ? "العودة إلى المنيو" : "شاشة استلام الطلبات");
      renderOrders(); window.scrollTo({ top:0, behavior:"smooth" });
    }
    function closeActiveModal(event) {
      if (event.key === "Escape") {
        if ($("#confirmationModal")?.classList.contains("open")) { $("#confirmationModal").classList.remove("open"); document.body.style.overflow = ""; }
        else if ($("#itemModal")?.classList.contains("open")) closeItemModal();
        else if ($("#cartPanel")?.classList.contains("open")) closeCart();
      }
    }
    document.addEventListener("DOMContentLoaded", () => {
      $$("[data-restaurant]").forEach(node => { node.textContent = RESTAURANT_NAME; });
      document.title = `${RESTAURANT_NAME} — اطلبها على مزاجك`;
      if ($("#menuGrid")) renderMenu();
      if ($("#cartItems")) renderCart();
      if ($("#ordersList")) renderOrders();
      if ($("#trackingList")) renderTracking();
      $("#categoryTabs")?.addEventListener("click", event => {
        const tab = event.target.closest("[data-category]");
        if (tab) setCategory(tab.dataset.category);
      });
      $("#searchInput")?.addEventListener("input", renderMenu);
      $("#openCart")?.addEventListener("click", () => location.href = "cart.html");
      $("#trackingToggle")?.addEventListener("click", () => location.href = "tracking.html");
      $("#closeCart")?.addEventListener("click", closeCart);
      $("#cartOverlay")?.addEventListener("click", closeCart);
      $("#closeItemModal")?.addEventListener("click", closeItemModal);
      $("#itemModal")?.addEventListener("click", event => { if (event.target === $("#itemModal")) closeItemModal(); });
      $("#addConfiguredItem")?.addEventListener("click", addConfiguredItem);
      $("#checkoutForm")?.addEventListener("submit", submitOrder);
      $("#cashierToggle")?.addEventListener("click", toggleCashier);
      $("#archiveToggle")?.addEventListener("click", () => {
        const archive = $("#deliveredOrders");
        if (!archive) return;
        archive.hidden = !archive.hidden;
      });
      document.addEventListener("keydown", closeActiveModal);
    });
    window.addEventListener("storage", event => {
      if (event.key !== STORAGE_KEY) return;
      appState = loadState();
      renderCart(); renderOrders();
    });
