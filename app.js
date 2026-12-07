/* ==========================================================================
   TASCA DAS TIAS — INTERACTIVE ENGINE
   - Bilingual PT / EN Dictionary & Live Switcher
   - Architectural Menu Tabs
   - Photo & Logo Management Mask ("Máscara") with IndexedDB Persistence
   - Export / Import JSON Backup
   ========================================================================== */

(() => {
  "use strict";

  const DB_NAME = "tasca_das_tias_studio_db";
  const DB_VERSION = 1;
  const STORE_NAME = "media_store";

  const DEFAULT_SLOTS = {
    hero: {
      src: "assets/hero-interior.jpg",
      labelPt: "01 · Sala Principal (Hero)",
      labelEn: "01 · Main Dining Room (Hero)",
      captionKey: "caption_hero",
    },
    philosophy: {
      src: "assets/vinhos-petiscos.jpg",
      labelPt: "02 · Vinhos & Filosofia",
      labelEn: "02 · Wines & Philosophy",
      captionKey: "caption_philosophy",
    },
    dish_tuna: {
      src: "assets/bife-atum.jpg",
      labelPt: "03 · Bife de Atum",
      labelEn: "03 · Grilled Tuna Steak",
      captionKey: "caption_tuna",
    },
    dish_alcatra: {
      src: "assets/alcatra-barro.jpg",
      labelPt: "04 · Alcatra em Barro",
      labelEn: "04 · Terceira Alcatra Clay Pot",
      captionKey: "caption_alcatra",
    },
  };

  /* ------------------------------------------------------------------------
     BILINGUAL DICTIONARY (PORTUGUESE & ENGLISH)
  ------------------------------------------------------------------------ */
  const I18N = {
    pt: {
      nav_philosophy: "Filosofia",
      nav_menu: "A Carta",
      nav_gallery: "Mesa & Sala",
      nav_reviews: "Elogios",
      nav_visit: "Visite-nos",
      btn_studio: "Fotos & Logo",
      btn_studio_full: "Inserir Fotos & Logótipo",
      btn_reserve: "Reservar",
      btn_call_reserve: "Reservar Mesa · +351 295 628 062",

      hero_island: "ILHA TERCEIRA · AÇORES",
      hero_title: "Tradição açoriana,<br /><em>alma de tasca contemporânea.</em>",
      hero_lead:
        "Desde 2014 no coração histórico de Angra do Heroísmo. Celebramos o receituário insular com o rigor, a leveza e a elegância das tascas de autor — entre a alcatra em barro, o atum do Atlântico e os vinhos vulcânicos.",
      hero_cta_menu: "Explorar a Carta",
      hero_cta_book: "Reservar · +351 295 628 062",

      fact_hours_label: "HORÁRIO DIÁRIO",
      fact_hours_val: "Seg – Dom · 12:00 – 00:00",
      fact_awards_label: "DISTINÇÕES",
      fact_awards_val: "Guía Repsol · Petit Futé 2026",
      fact_rating_label: "CLASSIFICAÇÃO",

      edit_photo_hint: "Alterar Foto",
      caption_hero: "A sala intimista, entre pedra calcária, madeira e retratos da memória terceirense.",
      caption_philosophy: "Vinhos vulcânicos do Pico e da Graciosa em harmonia com petiscos atlânticos.",
      caption_tuna: "Bife de Atum — selado no exterior, tenro e suculento no centro.",
      caption_alcatra: "Alcatra da Terceira — cozinhada lentamente em barro vidrado, todos os dias.",

      phil_eyebrow: "01 · FILOSOFIA",
      phil_title: "Onde a raiz da ilha encontra a vanguarda da tasca portuguesa.",
      phil_p1:
        "Inspirada no renascimento gastronómico das tascas gourmet de Lisboa, a Tasca das Tias nasceu para honrar a cozinha da Terceira sem a prender ao passado. Aqui, o tempo lento da tradição convive com a precisão contemporânea no ponto de cozedura, no empratamento limpo e na seleção criteriosa da matéria-prima.",
      phil_p2:
        "Nas paredes, grandes fotografias antigas recordam as gentes que fizeram a história de Angra do Heroísmo; na sala, o murmúrio da madeira quente, notas de bossa nova e folk criam um refúgio cosmopolita, familiar e descontraído — da primeira lasca em lata artesanal ao último cálice de vinho do Pico.",
      pillar_1_title: "Produto Atlântico",
      pillar_1_desc: "Atum fresco pescado à linha, lapas, cracas e carne açoriana de pastagem livre.",
      pillar_2_title: "Alguidar Diário",
      pillar_2_desc: "Alcatra Regional cozinhada lentamente em vinho tinto e especiarias todos os dias da semana.",
      pillar_3_title: "Garrafeira Vulcânica",
      pillar_3_desc: "Curadoria de brancos minerais e tintos do Pico e Graciosa ao lado de grandes casas do continente.",

      menu_eyebrow: "02 · A CARTA",
      menu_title: "Da partilha ao alguidar",
      menu_subtitle:
        "Pratos pensados para a mesa demorada: petiscos para começar ao centro, clássicos atlânticos executados no ponto exato e doçaria conventual da ilha.",
      tab_petiscos: "Petiscos & Mar",
      tab_mains: "Pratos Principais",
      tab_desserts: "Sobremesas",
      tab_wines: "Vinhos & Bebidas",

      tag_signature: "Assinatura",
      tag_ocean: "Atlântico",
      tag_classic: "Clássico",
      tag_terceira: "Património",
      tag_cellar: "Garrafeira",

      m_lascas_t: "Lascas da Casa em Lata Artesanal",
      m_lascas_d: "Peles de batata estaladiças servidas em latas de conserva fabricadas manualmente na ilha.",
      m_lapas_t: "Lapas Grelhadas dos Açores",
      m_lapas_d: "Na chapa com manteiga de alho, salsa fresca, malagueta suave e limão.",
      m_cracas_t: "Cracas & Amêijoas de Santo Cristo",
      m_cracas_d: "Marisco puro da costa açoriana, servido ao natural ou em molho aromático de coentros.",
      m_croquete_t: "Croquetes de Alcatra & Bolinhas de Alheira",
      m_croquete_d: "Releitura moderna dos sabores tradicionais em formato de petisco crocante e suculento.",
      m_polvo_t: "Salada de Polvo & Sopa de Peixe",
      m_polvo_d: "Polvo tenro em vinagrete de azeite e pimento; caldo rico de peixe fresco de rocha.",
      m_tabua_t: "Tábua de Queijos e Enchidos das Ilhas",
      m_tabua_d: "Queijo curado de São Jorge e Terceira, morcela regional frita e pão rústico.",

      m_atum_t: "Bife de Atum Grelhado",
      m_atum_d: "Lombo alto de atum atlântico selado na perfeição, suculento no centro, servido com acompanhamentos da época.",
      m_alcatra_t: "Alcatra Regional da Terceira",
      m_alcatra_d: "Perna de vaca estufada lentamente em alguidar de barro vidrado com vinho tinto, alho, pimenta da jamaica e toucinho — disponível todos os dias.",
      m_miolo_t: "Miolo de Alcatra & Filé Mignon",
      m_miolo_d: "Cortes nobres de novilho dos Açores grelhados no ponto, reconhecidos pela maciez excecional.",
      m_prego_t: "Prego às Tias & Prego de Picanha",
      m_prego_d: "A nossa abordagem gourmet ao clássico prego português, com carne maturada e molho da casa.",
      m_camarao_t: "Camarão às Tias & Pica-Pau",
      m_camarao_d: "Salteados aromáticos para partilhar com o pão molhado no molho rico de alho e vinho.",
      m_massa_t: "Massa de Camarão ou Amêijoa",
      m_massa_d: "Receita reconfortante com marisco fresco, tomate maduro e ervas da horta.",

      m_amelia_t: "Tarte de Queijada Dona Amélia",
      m_amelia_d: "A emblemática receita conventual terceirense com mel de cana, canela e especiarias, servida em versão tarte artesanal.",
      m_vinagre_t: "Doce de Vinagre",
      m_vinagre_d: "Sobremesa tradicional açoriana de textura sedosa e equilíbrio doce-ácido surpreendente.",
      m_mousse_t: "Mousse de Chocolate Negro & Tarte de Amêndoa",
      m_mousse_d: "Clássicos caseiros preparados diariamente na cozinha para fechar a refeição.",
      m_ananas_t: "Ananás dos Açores",
      m_ananas_d: "Fresco, aromático e naturalmente doce, cultivado em estufas tradicionais de vidro.",

      m_pico_t: "Brancos Vulcânicos do Pico & Graciosa",
      m_pico_d: "Castas Arinto dos Açores, Verdelho e Terrantez do Pico de salinidade atlântica vibrante.",
      m_continent_t: "Tintos do Douro, Alentejo & Bairrada",
      m_continent_d: "Seleção de produtores independentes pensada para escoltar a alcatra e os cortes grelhados.",
      m_sangria_t: "Sangria de Vinho Tinto da Casa",
      m_sangria_d: "Preparada no momento com fruta fresca da estação, especiarias e vinho regional.",
      m_beer_t: "Cerveja Especial & Gins Botânicos",
      m_beer_d: "A cerveja icónica dos Açores bem fresca e carta de digestivos portugueses.",

      menu_note: "Carta sazonal sujeita à disponibilidade do mar e da terra. Opções de meia-dose disponíveis mediante pedido.",

      gal_eyebrow: "03 · MESA & SALA",
      gal_title: "Ícones da nossa cozinha",
      gal_manage_btn: "Personalizar Fotografias",

      rev_eyebrow: "04 · RECONHECIMENTO & CRÍTICA",
      rev_title: "As melhores palavras à nossa mesa",
      rev_tripadvisor_link: "Ver no TripAdvisor ↗",
      acc_repsol: "Recomendado",

      rev_1_quote: "“O renomado bife de atum, suculento e cheio de sabor, com o ponto irrepreensível, não fica atrás da carne do filé mignon.”",
      rev_1_ctx: "Guia Gastronómico",
      rev_2_quote: "“Alcatra, talvez a melhor de todas que comemos, e o próprio ambiente familiar aliado à boa disposição, boa comida e boa bebida não se encontra em todo lado.”",
      rev_2_author: "Visitante Verificado",
      rev_2_ctx: "Avaliação 5 Estrelas",
      rev_3_quote: "“Uma das melhores mesas da Terceira. O bife de atum é simplesmente divinal, as carnes tenras e suculentas, com um ambiente moderno e acolhedor.”",
      rev_3_ctx: "Seleção Recomendada",
      rev_4_quote: "“Um dos nossos lugares favoritos para jantar em Angra. Pratos deliciosos, equipa atenciosa e uma tasca moderna com alma histórica.”",
      rev_4_ctx: "Crónica de Viagem",

      visit_eyebrow: "05 · VISITE-NOS & RESERVAS",
      visit_title: "À sua espera na Rua de São João",
      visit_note: "A nossa sala é acolhedora e enche rapidamente ao almoço e ao jantar. Recomendamos reserva antecipada por telefone para garantir a sua mesa.",
      lbl_address: "MORADA",
      lbl_hours: "HORÁRIO",
      val_hours: "Todos os dias · 12:00 – 00:00",
      val_kitchen: "Cozinha contínua até às 23:00",
      lbl_phone: "TELEFONE",
      reserve_box_title: "Reservar Mesa",
      reserve_box_desc: "Para grupos, jantares especiais ou confirmação imediata no próprio dia, ligue diretamente para a nossa equipa de sala.",
      btn_call_now: "Ligar · +351 295 628 062",
      btn_maps: "Abrir no Google Maps ↗",

      footer_tagline: "Tradição açoriana e alma de tasca contemporânea em Angra do Heroísmo.",
      footer_studio_link: "Abrir Máscara de Fotos & Logótipo",

      password_title: "Acesso à Personalização",
      password_intro: "Introduza a palavra-passe para aceder ao modo de personalização.",
      password_label: "Palavra-passe",
      password_error: "Palavra-passe incorreta. Tente novamente.",
      password_submit: "Entrar",
      nav_customization: "Personalização",

      studio_tag: "MÁSCARA DE EDIÇÃO · ARMAZENAMENTO LOCAL",
      studio_title: "Inserir Fotografias & Logótipo",
      studio_intro: "Carregue o seu logótipo e as fotografias do restaurante diretamente do computador ou telemóvel. As alterações ficam guardadas automaticamente no navegador e atualizam a página em tempo real.",
      studio_logo_title: "00 · Logótipo da Marca",
      studio_reset_logo: "Repor tipografia original",
      studio_logo_drop: "Clique ou arraste o ficheiro do logótipo (PNG, SVG, JPG)",
      studio_logo_height: "Altura no cabeçalho",
      studio_logo_invert: "Inverter cores do logótipo no rodapé escuro",
      studio_choose_file: "Escolher Ficheiro",
      studio_photos_title: "01–04 · Fotografias Principais do Site",
      studio_photos_hint: "Clique numa moldura para substituir",
      studio_philosophy_title: "03 · Texto da Filosofia / História",
      studio_philosophy_hint: "Edite os parágrafos da secção Filosofia",
      studio_philosophy_p1_label: "Parágrafo 1",
      studio_philosophy_p2_label: "Parágrafo 2",
      studio_extra_title: "05 · Galeria Adicional (Opcional)",
      studio_add_photo: "+ Adicionar Fotografia",
      studio_no_extra: "Nenhuma fotografia adicional carregada. Pode adicionar até 6 fotografias extras da sala, equipa ou pratos.",
      studio_export: "Exportar Backup (.json)",
      studio_import: "Importar Backup",
      studio_reset_all: "Repor tudo de origem",
      studio_done: "Concluir & Ver Site",
      slot_replace: "Substituir",
      slot_restore: "Repor",
      slot_caption_ph: "Legenda da fotografia...",
      extra_remove: "Remover",
      extra_caption_ph: "Legenda opcional...",
    },

    en: {
      nav_philosophy: "Philosophy",
      nav_menu: "The Menu",
      nav_gallery: "Table & Room",
      nav_reviews: "Acclaim",
      nav_visit: "Visit Us",
      btn_studio: "Photos & Logo",
      btn_studio_full: "Upload Photos & Logo",
      btn_reserve: "Book Table",
      btn_call_reserve: "Book a Table · +351 295 628 062",

      hero_island: "TERCEIRA ISLAND · AZORES",
      hero_title: "Azorean tradition,<br /><em>contemporary tasca soul.</em>",
      hero_lead:
        "Since 2014 in the historic heart of Angra do Heroísmo. We honor Terceira's island heritage with the precision, lightness, and poise of Lisbon's gourmet tascas — from clay-pot alcatra to Atlantic tuna and volcanic wines.",
      hero_cta_menu: "Explore the Menu",
      hero_cta_book: "Reserve · +351 295 628 062",

      fact_hours_label: "OPEN DAILY",
      fact_hours_val: "Mon – Sun · 12:00 – 00:00",
      fact_awards_label: "RECOGNITION",
      fact_awards_val: "Guía Repsol · Petit Futé 2026",
      fact_rating_label: "RATING",

      edit_photo_hint: "Change Photo",
      caption_hero: "Our intimate dining room, framed in warm limestone, dark oak, and historic island portraits.",
      caption_philosophy: "Volcanic wines from Pico and Graciosa paired with Atlantic petiscos.",
      caption_tuna: "Grilled Tuna Steak — seared crisp outside, ruby-tender at the center.",
      caption_alcatra: "Terceira Alcatra — slow-braised daily in glazed clay pots with red wine and spice.",

      phil_eyebrow: "01 · PHILOSOPHY",
      phil_title: "Where island roots meet the poise of the modern Portuguese tasca.",
      phil_p1:
        "Inspired by the culinary renaissance of Lisbon's gourmet tascas, Tasca das Tias was founded to celebrate Terceira's cuisine without locking it in the past. Slow traditional recipes meet contemporary precision in sear, plating, and ingredient sourcing.",
      phil_p2:
        "Vintage portraits along the walls honor the people who shaped Angra do Heroísmo; inside, warm timber, soft bossa nova, and folk melodies create a relaxed yet cosmopolitan sanctuary — from crisp potato lascas in handmade tins to a final glass of Pico wine.",
      pillar_1_title: "Atlantic Sourcing",
      pillar_1_desc: "Line-caught tuna, grilled limpets, barnacles, and pasture-raised Azorean beef.",
      pillar_2_title: "Daily Clay Pot",
      pillar_2_desc: "Signature Alcatra Regional slow-cooked in red wine and spices every single day.",
      pillar_3_title: "Volcanic Cellar",
      pillar_3_desc: "Curated mineral whites and reds from Pico and Graciosa alongside mainland estates.",

      menu_eyebrow: "02 · THE MENU",
      menu_title: "From shared petiscos to the clay pot",
      menu_subtitle:
        "Dishes crafted for unhurried dining: small plates to start at the center, Atlantic classics cooked to the second, and conventual island desserts.",
      tab_petiscos: "Petiscos & Sea",
      tab_mains: "Main Courses",
      tab_desserts: "Desserts",
      tab_wines: "Wines & Drinks",

      tag_signature: "Signature",
      tag_ocean: "Atlantic",
      tag_classic: "Classic",
      tag_terceira: "Heritage",
      tag_cellar: "Cellar",

      m_lascas_t: "House Lascas in Handmade Tin",
      m_lascas_d: "Crisp fried potato skins served inside artisanal tin cans crafted locally on the island.",
      m_lapas_t: "Azorean Grilled Limpets (Lapas)",
      m_lapas_d: "Sizzling on the grill with garlic butter, fresh parsley, gentle chili, and lemon.",
      m_cracas_t: "Barnacles & Santo Cristo Clams",
      m_cracas_d: "Pure Azorean coastal shellfish, served natural or with fragrant coriander broth.",
      m_croquete_t: "Alcatra Croquettes & Alheira Bites",
      m_croquete_d: "A refined, crisp tasca interpretation of classic Portuguese slow-cooked flavors.",
      m_polvo_t: "Azores Octopus Salad & Fish Soup",
      m_polvo_d: "Tender octopus dressed in olive oil and bell pepper; rich coastal rockfish broth.",
      m_tabua_t: "Island Cheese & Cured Meat Board",
      m_tabua_d: "Aged São Jorge and Terceira cheeses, fried regional blood sausage, and rustic bread.",

      m_atum_t: "Grilled Azorean Tuna Steak",
      m_atum_d: "Thick Atlantic tuna loin seared to perfection, succulent inside, with seasonal accompaniments.",
      m_alcatra_t: "Terceira Regional Alcatra",
      m_alcatra_d: "Beef rump slow-braised in a glazed terracotta pot with red wine, garlic, allspice, and bacon — served every day.",
      m_miolo_t: "Alcatra Heart & Filet Mignon",
      m_miolo_d: "Prime cuts of grass-fed Azorean beef grilled to order, celebrated for remarkable tenderness.",
      m_prego_t: "Prego às Tias & Picanha Steak Sandwich",
      m_prego_d: "Our gourmet tribute to the classic Portuguese prego, layered with house-aged beef and sauce.",
      m_camarao_t: "House-Style Shrimp & Pica-Pau",
      m_camarao_d: "Aromatic pan-seared dishes meant for sharing and soaking crusty bread in garlic wine sauce.",
      m_massa_t: "Shrimp or Clam Pasta",
      m_massa_d: "Comforting pasta tossed with fresh island shellfish, ripe tomato, and garden herbs.",

      m_amelia_t: "Dona Amélia Queijada Tart",
      m_amelia_d: "Terceira's iconic conventual recipe with cane honey, cinnamon, and spice, reimagined as an artisanal tart.",
      m_vinagre_t: "Doce de Vinagre",
      m_vinagre_d: "Traditional Azorean pudding with a silky texture and delicate sweet-tart balance.",
      m_mousse_t: "Dark Chocolate Mousse & Almond Tart",
      m_mousse_d: "Homemade classics prepared daily in our kitchen to conclude your evening.",
      m_ananas_t: "Azorean Pineapple",
      m_ananas_d: "Fresh, fragrant, and naturally sweet, cultivated in traditional glass greenhouses.",

      m_pico_t: "Volcanic Whites from Pico & Graciosa",
      m_pico_d: "Indigenous Arinto dos Açores, Verdelho, and Terrantez do Pico brimming with Atlantic salinity.",
      m_continent_t: "Douro, Alentejo & Bairrada Reds",
      m_continent_d: "Independent Portuguese winemakers selected to pair with clay-pot alcatra and grilled cuts.",
      m_sangria_t: "House Red Wine Sangria",
      m_sangria_d: "Prepared fresh to order with seasonal fruit, warm spices, and regional wine.",
      m_beer_t: "Especial Azorean Beer & Botanical Gins",
      m_beer_d: "Ice-cold local Especial lager alongside Portuguese digestifs and craft gins.",

      menu_note: "Seasonal menu subject to ocean catch and market availability. Half-portions available upon request.",

      gal_eyebrow: "03 · TABLE & ROOM",
      gal_title: "Icons from our kitchen",
      gal_manage_btn: "Customize Photographs",

      rev_eyebrow: "04 · ACCLAIM & REVIEWS",
      rev_title: "Selected words from our table",
      rev_tripadvisor_link: "View on TripAdvisor ↗",
      acc_repsol: "Recommended",

      rev_1_quote: "“The renowned tuna steak, succulent and full of flavor, cooked to an irreproachable point, is not far behind the filet mignon.”",
      rev_1_ctx: "Culinary Guide",
      rev_2_quote: "“Alcatra, perhaps the best of all we ate — and the warm family atmosphere combined with good spirit, great food, and fine wine is rare to find.”",
      rev_2_author: "Verified Guest",
      rev_2_ctx: "5-Star Review",
      rev_3_quote: "“One of the finest tables on Terceira. The tuna steak is simply divine, the meats tender and juicy, all in a modern, welcoming setting.”",
      rev_3_ctx: "Recommended Selection",
      rev_4_quote: "“One of our favorite places to have dinner in Angra. Delicious dishes, attentive team, and a modern tasca with historic soul.”",
      rev_4_ctx: "Travel Journal",

      visit_eyebrow: "05 · VISIT US & RESERVATIONS",
      visit_title: "Waiting for you on Rua de São João",
      visit_note: "Our dining room is intimate and fills quickly for both lunch and dinner. We strongly recommend reserving ahead by phone.",
      lbl_address: "ADDRESS",
      lbl_hours: "HOURS",
      val_hours: "Every day · 12:00 – 00:00",
      val_kitchen: "Continuous kitchen service until 23:00",
      lbl_phone: "PHONE",
      reserve_box_title: "Book a Table",
      reserve_box_desc: "For groups, special dinners, or same-day confirmation, please call our dining room team directly.",
      btn_call_now: "Call · +351 295 628 062",
      btn_maps: "Open in Google Maps ↗",

      footer_tagline: "Azorean tradition and contemporary tasca soul in Angra do Heroísmo.",
      footer_studio_link: "Open Photo & Logo Studio Mask",

      password_title: "Customization Access",
      password_intro: "Enter the password to access the customization mode.",
      password_label: "Password",
      password_error: "Incorrect password. Please try again.",
      password_submit: "Enter",
      nav_customization: "Customization",

      studio_tag: "MEDIA MASK · LOCAL BROWSER STORAGE",
      studio_title: "Upload Photos & Logo",
      studio_intro: "Upload your brand logo and restaurant photography directly from your computer or phone. Changes are saved automatically in your browser and update the site live.",
      studio_logo_title: "00 · Brand Logo",
      studio_reset_logo: "Restore default wordmark",
      studio_logo_drop: "Click or drop your logo file here (PNG, SVG, JPG)",
      studio_logo_height: "Header height",
      studio_logo_invert: "Invert logo colors on dark footer",
      studio_choose_file: "Choose File",
      studio_photos_title: "01–04 · Main Editorial Photos",
      studio_photos_hint: "Click any frame to replace",
      studio_philosophy_title: "03 · Philosophy Text / History",
      studio_philosophy_hint: "Edit the Philosophy section paragraphs",
      studio_philosophy_p1_label: "Paragraph 1",
      studio_philosophy_p2_label: "Paragraph 2",
      studio_extra_title: "05 · Additional Gallery (Optional)",
      studio_add_photo: "+ Add Photo",
      studio_no_extra: "No additional photos uploaded yet. You can add up to 6 extra photos of the dining room, team, or dishes.",
      studio_export: "Export Backup (.json)",
      studio_import: "Import Backup",
      studio_reset_all: "Restore all defaults",
      studio_done: "Done & View Site",
      slot_replace: "Replace",
      slot_restore: "Reset",
      slot_caption_ph: "Photo caption...",
      extra_remove: "Remove",
      extra_caption_ph: "Optional caption...",
    },
  };

  /* ------------------------------------------------------------------------
     APPLICATION STATE
  ------------------------------------------------------------------------ */
  let state = {
    lang: localStorage.getItem("tasca_lang") === "en" ? "en" : "pt",
    logo: {
      dataUrl: null,
      height: 44,
      invertFooter: false,
    },
    slots: {
      hero: { dataUrl: null, caption: "" },
      philosophy: { dataUrl: null, caption: "" },
      dish_tuna: { dataUrl: null, caption: "" },
      dish_alcatra: { dataUrl: null, caption: "" },
    },
    extras: [], // Array of { id, dataUrl, caption }
  };

  /* ------------------------------------------------------------------------
     INDEXED DB PERSISTENCE (Supports large images seamlessly)
  ------------------------------------------------------------------------ */
  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function savePersistedMedia() {
    try {
      const db = await openDB();
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      store.put(
        {
          logo: state.logo,
          slots: state.slots,
          extras: state.extras,
        },
        "studio_payload"
      );
      return new Promise((resolve) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch (err) {
      console.warn("IndexedDB save fallback ignored:", err);
    }
  }

  async function loadPersistedMedia() {
    try {
      const db = await openDB();
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get("studio_payload");
      return new Promise((resolve) => {
        req.onsuccess = () => {
          if (req.result) {
            if (req.result.logo) state.logo = { ...state.logo, ...req.result.logo };
            if (req.result.slots) state.slots = { ...state.slots, ...req.result.slots };
            if (Array.isArray(req.result.extras)) state.extras = req.result.extras;
          }
          resolve();
        };
        req.onerror = () => resolve();
      });
    } catch (err) {
      console.warn("IndexedDB load ignored:", err);
    }
  }

  /* ------------------------------------------------------------------------
     IMAGE READER / SMART COMPRESSION FOR SMOOTH PERFORMANCE
  ------------------------------------------------------------------------ */
  function fileToDataUrl(file, maxDimension = 1800, quality = 0.88) {
    return new Promise((resolve, reject) => {
      // Preserve SVG / transparent PNG logos directly without JPEG flattening
      if (file.type === "image/svg+xml" || file.type === "image/png") {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const ratio = Math.min(1, maxDimension / Math.max(img.width, img.height));
          const w = Math.round(img.width * ratio);
          const h = Math.round(img.height * ratio);
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = () => resolve(e.target.result);
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /* ------------------------------------------------------------------------
     LANGUAGE RENDERING
  ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem("tasca_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;

    const dict = I18N[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        // Don't overwrite custom user-entered caption if one is saved
        const slotCap = el.dataset.slotCaption;
        if (slotCap && state.slots[slotCap]?.caption) return;

        if (key === "hero_title") {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // Update logo height label preserving number
    const logoHeightEl = document.querySelector("[data-i18n='studio_logo_height']");
    if (logoHeightEl) {
      logoHeightEl.innerHTML = `${dict.studio_logo_height} (<strong id="logoHeightVal">${state.logo.height}</strong>px)`;
    }

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.setLang === lang);
    });

    renderStudioSlots();
  }

  /* ------------------------------------------------------------------------
     LIVE DOM SYNC FOR LOGO, SLOTS, AND EXTRA GALLERY
  ------------------------------------------------------------------------ */
  function syncMediaToPage() {
    // 1. Logo
    const defaultHeaderMark = document.getElementById("defaultBrandMark");
    const customHeaderImg = document.getElementById("customLogoImg");
    const defaultFooterMark = document.getElementById("footerDefaultMark");
    const customFooterImg = document.getElementById("footerCustomLogoImg");
    const studioLogoPreview = document.getElementById("studioLogoPreview");
    const logoPlaceholder = document.querySelector("#logoPreviewBox .dropzone-placeholder");

    if (state.logo.dataUrl) {
      customHeaderImg.src = state.logo.dataUrl;
      customHeaderImg.style.height = `${state.logo.height}px`;
      customHeaderImg.classList.remove("hidden");
      defaultHeaderMark.classList.add("hidden");

      customFooterImg.src = state.logo.dataUrl;
      customFooterImg.classList.remove("hidden");
      customFooterImg.classList.toggle("is-inverted", Boolean(state.logo.invertFooter));
      defaultFooterMark.classList.add("hidden");

      studioLogoPreview.src = state.logo.dataUrl;
      studioLogoPreview.classList.remove("hidden");
      logoPlaceholder.classList.add("hidden");
    } else {
      customHeaderImg.classList.add("hidden");
      defaultHeaderMark.classList.remove("hidden");
      customFooterImg.classList.add("hidden");
      defaultFooterMark.classList.remove("hidden");
      studioLogoPreview.classList.add("hidden");
      logoPlaceholder.classList.remove("hidden");
    }

    document.getElementById("logoHeightRange").value = state.logo.height;
    const hVal = document.getElementById("logoHeightVal");
    if (hVal) hVal.textContent = state.logo.height;
    document.getElementById("logoInvertFooter").checked = Boolean(state.logo.invertFooter);

    // 2. Main Slots
    Object.keys(DEFAULT_SLOTS).forEach((slotKey) => {
      const def = DEFAULT_SLOTS[slotKey];
      const saved = state.slots[slotKey];
      const imgEl = document.querySelector(`[data-slot-img="${slotKey}"]`);
      const capEl = document.querySelector(`[data-slot-caption="${slotKey}"]`);

      if (imgEl) {
        imgEl.src = saved?.dataUrl || def.src;
      }
      if (capEl) {
        capEl.textContent = saved?.caption?.trim()
          ? saved.caption
          : I18N[state.lang][def.captionKey];
      }
    });

    // 3. Extra Gallery Grid on Page
    const extraGrid = document.getElementById("extraGalleryGrid");
    if (state.extras.length === 0) {
      extraGrid.classList.add("hidden");
      extraGrid.innerHTML = "";
    } else {
      extraGrid.classList.remove("hidden");
      extraGrid.innerHTML = state.extras
        .map((item, idx) => {
          const num = String(idx + 5).padStart(2, "0");
          const cap = item.caption ? escapeHtml(item.caption) : "Tasca das Tias · Angra do Heroísmo";
          return `
            <figure class="editorial-frame frame-landscape">
              <img src="${item.dataUrl}" alt="${cap}" />
              <figcaption class="frame-caption dark-caption">
                <span class="caption-index">${num}</span>
                <span>${cap}</span>
              </figcaption>
            </figure>
          `;
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     RENDER STUDIO MASK CONTROLS
  ------------------------------------------------------------------------ */
  function renderStudioSlots() {
    const dict = I18N[state.lang];
    const grid = document.getElementById("slotsGrid");
    if (!grid) return;

    grid.innerHTML = Object.keys(DEFAULT_SLOTS)
      .map((slotKey) => {
        const def = DEFAULT_SLOTS[slotKey];
        const saved = state.slots[slotKey] || {};
        const label = state.lang === "pt" ? def.labelPt : def.labelEn;
        const src = saved.dataUrl || def.src;

        return `
          <div class="slot-card" data-studio-slot="${slotKey}">
            <div class="slot-card-top">
              <span class="slot-card-title">${label}</span>
              ${
                saved.dataUrl
                  ? `<button type="button" class="btn-text-danger" data-reset-slot="${slotKey}">${dict.slot_restore}</button>`
                  : ""
              }
            </div>
            <div class="slot-thumb-wrap" data-pick-slot="${slotKey}">
              <img src="${src}" alt="${label}" />
              <span class="slot-thumb-badge">${dict.slot_replace}</span>
              <input type="file" accept="image/*" hidden data-file-slot="${slotKey}" />
            </div>
            <input
              type="text"
              class="slot-caption-input"
              data-caption-input="${slotKey}"
              value="${escapeAttr(saved.caption || "")}"
              placeholder="${escapeAttr(dict.slot_caption_ph)}"
            />
          </div>
        `;
      })
      .join("");

    // Bind slot interactions
    grid.querySelectorAll("[data-pick-slot]").forEach((thumb) => {
      const slotKey = thumb.dataset.pickSlot;
      const fileInput = thumb.querySelector(`[data-file-slot="${slotKey}"]`);

      thumb.addEventListener("click", () => fileInput.click());
      thumb.addEventListener("dragover", (e) => {
        e.preventDefault();
        thumb.style.outline = "2px solid var(--accent-wine)";
      });
      thumb.addEventListener("dragleave", () => {
        thumb.style.outline = "none";
      });
      thumb.addEventListener("drop", async (e) => {
        e.preventDefault();
        thumb.style.outline = "none";
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith("image/")) {
          await handleSlotUpload(slotKey, file);
        }
      });

      fileInput.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (file) await handleSlotUpload(slotKey, file);
      });
    });

    grid.querySelectorAll("[data-reset-slot]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const key = btn.dataset.resetSlot;
        state.slots[key].dataUrl = null;
        await savePersistedMedia();
        syncMediaToPage();
        renderStudioSlots();
      });
    });

    grid.querySelectorAll("[data-caption-input]").forEach((input) => {
      input.addEventListener("input", async () => {
        const key = input.dataset.captionInput;
        state.slots[key].caption = input.value;
        syncMediaToPage();
        await savePersistedMedia();
      });
    });

    renderExtraSlots();
  }

  function renderExtraSlots() {
    const dict = I18N[state.lang];
    const list = document.getElementById("extraSlotsList");
    if (!list) return;

    if (state.extras.length === 0) {
      list.innerHTML = `<p class="empty-extra-msg" id="emptyExtraMsg">${dict.studio_no_extra}</p>`;
      return;
    }

    list.innerHTML = state.extras
      .map(
        (item) => `
      <div class="slot-card">
        <div class="slot-thumb-wrap" style="cursor: default;">
          <img src="${item.dataUrl}" alt="Extra" />
        </div>
        <input
          type="text"
          class="slot-caption-input"
          data-extra-caption="${item.id}"
          value="${escapeAttr(item.caption || "")}"
          placeholder="${escapeAttr(dict.extra_caption_ph)}"
        />
        <div class="slot-card-actions">
          <button type="button" class="btn-text-danger" data-remove-extra="${item.id}">${dict.extra_remove}</button>
        </div>
      </div>
    `
      )
      .join("");

    list.querySelectorAll("[data-extra-caption]").forEach((inp) => {
      inp.addEventListener("input", async () => {
        const item = state.extras.find((x) => x.id === inp.dataset.extraCaption);
        if (item) {
          item.caption = inp.value;
          syncMediaToPage();
          await savePersistedMedia();
        }
      });
    });

    list.querySelectorAll("[data-remove-extra]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        state.extras = state.extras.filter((x) => x.id !== btn.dataset.removeExtra);
        await savePersistedMedia();
        syncMediaToPage();
        renderExtraSlots();
      });
    });
  }

  async function handleSlotUpload(slotKey, file) {
    const dataUrl = await fileToDataUrl(file);
    state.slots[slotKey].dataUrl = dataUrl;
    await savePersistedMedia();
    syncMediaToPage();
    renderStudioSlots();
  }

  /* ------------------------------------------------------------------------
     STUDIO MODAL CONTROLS & EVENTS
  ------------------------------------------------------------------------ */
  function openStudio(focusSlot = null) {
    const modal = document.getElementById("studioModal");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (focusSlot) {
      setTimeout(() => {
        const card = document.querySelector(`[data-studio-slot="${focusSlot}"]`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.style.outline = "2px solid var(--accent-wine)";
          setTimeout(() => (card.style.outline = "none"), 1400);
        }
      }, 220);
    }
  }

  function closeStudio() {
    const modal = document.getElementById("studioModal");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replaceAll("'", "&#39;");
  }

  /* ------------------------------------------------------------------------
     INITIALIZATION
  ------------------------------------------------------------------------ */
  async function init() {
    document.getElementById("currentYear").textContent = new Date().getFullYear();

    await loadPersistedMedia();
    applyLanguage(state.lang);
    syncMediaToPage();

    // Language switch buttons
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.setLang);
        syncMediaToPage();
      });
    });

    // Menu tabs
    document.querySelectorAll("[data-menu-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.menuTab;
        document.querySelectorAll("[data-menu-tab]").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        document.querySelectorAll(".menu-panel").forEach((panel) => {
          panel.classList.toggle("is-active", panel.id === `panel-${target}`);
        });
      });
    });

    // Mobile drawer
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      mobileBtn.setAttribute("aria-expanded", open ? "true" : "false");
      mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    });

    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Studio Mask open/close triggers
    document.querySelectorAll(".studio-trigger").forEach((btn) => {
      btn.addEventListener("click", () => openStudio());
    });

    // Long press on studio trigger to reveal customization menu
    let pressTimer = null;
    document.querySelectorAll(".studio-trigger").forEach((btn) => {
      const startPress = () => {
        pressTimer = setTimeout(() => {
          showCustomizationMenu();
        }, 800);
      };
      const endPress = () => clearTimeout(pressTimer);
      btn.addEventListener("mousedown", startPress);
      btn.addEventListener("touchstart", startPress, { passive: true });
      btn.addEventListener("mouseup", endPress);
      btn.addEventListener("mouseleave", endPress);
      btn.addEventListener("touchend", endPress);
      btn.addEventListener("touchcancel", endPress);
    });

    function showCustomizationMenu() {
      document.querySelectorAll(".customization-trigger").forEach((el) => {
        el.style.display = "inline-flex";
        el.style.animation = "fadeIn 0.3s var(--ease)";
      });
      // Also show a subtle notification
      showToast("Menu de personalização revelado. Clique para aceder.");
    }

    function showToast(message) {
      const existing = document.querySelector(".toast-notification");
      if (existing) existing.remove();

      const toast = document.createElement("div");
      toast.className = "toast-notification";
      toast.textContent = message;
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);

      requestAnimationFrame(() => toast.classList.add("is-visible"));

      setTimeout(() => {
        toast.classList.remove("is-visible");
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }

    // Customization trigger - shows password modal
    document.querySelectorAll(".customization-trigger").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openPasswordModal();
      });
    });

    document.querySelectorAll("[data-open-slot]").forEach((btn) => {
      btn.addEventListener("click", () => openStudio(btn.dataset.openSlot));
    });

    document.getElementById("closeStudioBtn").addEventListener("click", closeStudio);
    document.getElementById("doneStudioBtn").addEventListener("click", closeStudio);
    document.getElementById("studioModal").addEventListener("click", (e) => {
      if (e.target.id === "studioModal") closeStudio();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeStudio();
    });

    // Password Modal
    const passwordModal = document.getElementById("passwordModal");
    const passwordInput = document.getElementById("passwordInput");
    const passwordError = document.getElementById("passwordError");
    const submitPasswordBtn = document.getElementById("submitPasswordBtn");
    const closePasswordBtn = document.getElementById("closePasswordBtn");

    const CUSTOMIZATION_PASSWORD = "tascadast1as";

    function openPasswordModal() {
      passwordModal.classList.add("is-open");
      passwordModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      passwordInput.value = "";
      passwordError.classList.add("hidden");
      setTimeout(() => passwordInput.focus(), 100);
    }

    function closePasswordModal() {
      passwordModal.classList.remove("is-open");
      passwordModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      passwordInput.value = "";
      passwordError.classList.add("hidden");
    }

    function verifyPassword() {
      const enteredPassword = passwordInput.value.trim();
      if (enteredPassword === CUSTOMIZATION_PASSWORD) {
        closePasswordModal();
        openStudio();
      } else {
        passwordError.classList.remove("hidden");
        passwordInput.value = "";
        passwordInput.focus();
      }
    }

    submitPasswordBtn.addEventListener("click", verifyPassword);
    passwordInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") verifyPassword();
    });
    closePasswordBtn.addEventListener("click", closePasswordModal);
    passwordModal.addEventListener("click", (e) => {
      if (e.target.id === "passwordModal") closePasswordModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closePasswordModal();
    });

    // Logo Upload & Dropzone
    const logoDropzone = document.getElementById("logoDropzone");
    const logoFileInput = document.getElementById("logoFileInput");
    const pickLogoBtn = document.getElementById("pickLogoBtn");

    logoDropzone.addEventListener("click", () => logoFileInput.click());
    pickLogoBtn.addEventListener("click", () => logoFileInput.click());

    logoDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      logoDropzone.classList.add("is-dragover");
    });
    logoDropzone.addEventListener("dragleave", () => {
      logoDropzone.classList.remove("is-dragover");
    });
    logoDropzone.addEventListener("drop", async (e) => {
      e.preventDefault();
      logoDropzone.classList.remove("is-dragover");
      const file = e.dataTransfer.files?.[0];
      if (file && file.type.startsWith("image/")) {
        state.logo.dataUrl = await fileToDataUrl(file, 900, 0.95);
        await savePersistedMedia();
        syncMediaToPage();
      }
    });

    logoFileInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (file) {
        state.logo.dataUrl = await fileToDataUrl(file, 900, 0.95);
        await savePersistedMedia();
        syncMediaToPage();
      }
    });

    document.getElementById("logoHeightRange").addEventListener("input", async (e) => {
      state.logo.height = Number(e.target.value);
      syncMediaToPage();
      await savePersistedMedia();
    });

    document.getElementById("logoInvertFooter").addEventListener("change", async (e) => {
      state.logo.invertFooter = e.target.checked;
      syncMediaToPage();
      await savePersistedMedia();
    });

    document.getElementById("resetLogoBtn").addEventListener("click", async () => {
      state.logo.dataUrl = null;
      await savePersistedMedia();
      syncMediaToPage();
    });

    // Extra Photos
    const addExtraBtn = document.getElementById("addExtraPhotoBtn");
    const extraInput = document.getElementById("extraPhotoInput");
    addExtraBtn.addEventListener("click", () => extraInput.click());
    extraInput.addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      for (const file of files) {
        if (state.extras.length >= 6) break;
        const dataUrl = await fileToDataUrl(file, 1600, 0.86);
        state.extras.push({
          id: `ex_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          dataUrl,
          caption: "",
        });
      }
      extraInput.value = "";
      await savePersistedMedia();
      syncMediaToPage();
      renderExtraSlots();
    });

    // Export / Import Backup
    document.getElementById("exportBackupBtn").addEventListener("click", () => {
      const payload = JSON.stringify(
        { logo: state.logo, slots: state.slots, extras: state.extras },
        null,
        2
      );
      const blob = new Blob([payload], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "tasca-das-tias-media-backup.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    const importBtn = document.getElementById("importBackupBtn");
    const importInput = document.getElementById("importBackupInput");
    importBtn.addEventListener("click", () => importInput.click());
    importInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed.logo) state.logo = { ...state.logo, ...parsed.logo };
          if (parsed.slots) state.slots = { ...state.slots, ...parsed.slots };
          if (Array.isArray(parsed.extras)) state.extras = parsed.extras.slice(0, 6);
          await savePersistedMedia();
          syncMediaToPage();
          renderStudioSlots();
        } catch (err) {
          console.error("Invalid backup JSON:", err);
        }
      };
      reader.readAsText(file);
      importInput.value = "";
    });

    // Reset All
    document.getElementById("resetAllMediaBtn").addEventListener("click", async () => {
      state.logo = { dataUrl: null, height: 44, invertFooter: false };
      state.slots = {
        hero: { dataUrl: null, caption: "" },
        philosophy: { dataUrl: null, caption: "" },
        dish_tuna: { dataUrl: null, caption: "" },
        dish_alcatra: { dataUrl: null, caption: "" },
      };
      state.extras = [];
      await savePersistedMedia();
      syncMediaToPage();
      renderStudioSlots();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
