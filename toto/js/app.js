/**
 * ============================================================
 * SAYONMARKET — Application Complète
 * Marché Digital de Guinée 🇬🇳
 * Compte CLIENT  : parcourir, favoris, WhatsApp
 * Compte COMMERÇANT : publier, gérer, statistiques
 * ============================================================
 */

'use strict';

/* ============================================================
   ADMIN CONFIG — Créateur de l'application
   ============================================================ */
var ADMIN_EMAIL    = 'souaresayon@gmail.com';  // Email du créateur
var ADMIN_PASS     = 'Sayon224Admin!';          // Mot de passe admin (à garder secret)
var SUBSCRIPTION_PRICE = 20000;                 // 20 000 GNF / mois
var SUBSCRIPTION_DAYS  = 30;                    // Durée abonnement en jours

/* ============================================================
   EMAILJS — Envoi réel de codes par Gmail
   1. Créez un compte GRATUIT sur https://emailjs.com
   2. Email Services → "Add Service" → choisir Gmail → copier Service ID
   3. Email Templates → créer un template avec ces variables :
        {{to_name}}   = prénom du destinataire
        {{to_email}}  = adresse email
        {{reset_code}}= code à 6 chiffres
        {{expiry}}    = durée de validité
   4. Copiez vos identifiants ci-dessous et passez EMAILJS_ENABLED à true
   ============================================================ */
var EMAILJS_SERVICE_ID  = 'service_xxxxxxx';   // Votre Service ID EmailJS
var EMAILJS_TEMPLATE_ID = 'template_xxxxxxx';  // Votre Template ID EmailJS
var EMAILJS_PUBLIC_KEY  = 'xxxxxxxxxxxxxxxxxxxx'; // Votre Public Key EmailJS
var EMAILJS_ENABLED     = false;               // Passer à true après configuration

/* ============================================================
   FIREBASE CONFIG (optionnel)
   ============================================================ */
var FIREBASE_CONFIG = {
    apiKey:            "VOTRE_API_KEY",
    authDomain:        "sayonmarket-app.firebaseapp.com",
    projectId:         "sayonmarket-app",
    storageBucket:     "sayonmarket-app.appspot.com",
    messagingSenderId: "VOTRE_SENDER_ID",
    appId:             "VOTRE_APP_ID"
};

/* ============================================================
   CATÉGORIES
   ============================================================ */
var CATEGORIES = [
    /* ---- Produits Physiques ---- */
    { id:'telephones',   label:'Téléphones',       icon:'📱', digital:false },
    { id:'informatique', label:'Informatique',      icon:'💻', digital:false },
    { id:'electronique', label:'Électronique',      icon:'🔌', digital:false },
    { id:'mode',         label:'Mode',              icon:'👕', digital:false },
    { id:'chaussures',   label:'Chaussures',        icon:'👟', digital:false },
    { id:'beaute',       label:'Beauté',            icon:'💄', digital:false },
    { id:'maison',       label:'Maison',            icon:'🏠', digital:false },
    { id:'automobile',   label:'Automobile',        icon:'🚘', digital:false },
    { id:'moto',         label:'Moto',              icon:'🛵', digital:false },
    { id:'gaming',       label:'Gaming',            icon:'🎮', digital:false },
    { id:'accessoires',  label:'Accessoires',       icon:'⌚', digital:false },
    { id:'alimentation', label:'Alimentation',      icon:'🍔', digital:false },
    { id:'sante',        label:'Santé & Pharmacie', icon:'💊', digital:false },
    { id:'sport',        label:'Sport & Fitness',   icon:'⚽', digital:false },
    { id:'animaux',      label:'Animaux',           icon:'🐾', digital:false },
    { id:'agriculture',  label:'Agriculture',       icon:'🌾', digital:false },
    { id:'services',     label:'Services Pro',      icon:'🛠️', digital:false },
    { id:'immobilier',   label:'Immobilier',        icon:'🏗️', digital:false },
    /* ---- Produits Digitaux (non physiques) ---- */
    { id:'logiciels',    label:'Logiciels & Licences', icon:'💿', digital:true },
    { id:'jeux-digital', label:'Jeux Digitaux',     icon:'🕹️', digital:true },
    { id:'ebooks',       label:'Ebooks & Cours',    icon:'📚', digital:true },
    { id:'formation',    label:'Formations Online', icon:'🎓', digital:true },
    { id:'musique',      label:'Musique & Audio',   icon:'🎵', digital:true },
    { id:'design',       label:'Design & Création', icon:'🎨', digital:true },
    { id:'sites-apps',   label:'Sites Web & Apps',  icon:'🌐', digital:true },
    { id:'cartes',       label:'Cartes Cadeaux',    icon:'🎁', digital:true },
    { id:'abonnements',  label:'Abonnements',       icon:'📡', digital:true },
    { id:'crypto',       label:'Crypto & Finance',  icon:'💰', digital:true },
    { id:'autres',       label:'Autres',            icon:'📦', digital:false },
];

/* ---- TOUTES LES GRANDES VILLES DE GUINÉE ---- */
var VILLES = [
    /* Gouvernorat de Conakry */
    'Conakry','Ratoma','Matam','Kaloum','Dixinn','Matoto',
    /* Région de Kindia */
    'Kindia','Coyah','Dubréka','Forecariah','Télimélé','Friguiagbé',
    /* Région de Boké */
    'Boké','Boffa','Fria','Gaoual','Koundara','Kamsar','Sangarédi','Bintimodia',
    /* Région de Mamou */
    'Mamou','Dalaba','Pita','Porédaka',
    /* Région de Labé */
    'Labé','Koubia','Lélouma','Mali','Tougué','Popodara',
    /* Région de Faranah */
    'Faranah','Dabola','Dinguiraye','Kissidougou','Kérouané',
    /* Région de Kankan */
    'Kankan','Kouroussa','Mandiana','Siguiri','Kankan-Préfecture','Balandougou',
    /* Région de N\'Zérékoré */
    'N\'Zérékoré','Beyla','Guéckédou','Lola','Macenta','Yomou','Nzérékoré-Centre',
    /* Villes frontalières */
    'Benty','Conakry-Port','Matoto-Aéroport',
];
var ETATS  = ['Neuf','Occasion — Très bon état','Occasion — Bon état','Occasion — État correct','Pour pièces'];
var WA_MSG = 'Bonjour, je suis intéressé par ce produit disponible sur SayonMarket 🇬🇳';

/* ---- PARTENAIRES & PUBLICITÉS (ticker) ---- */
var TICKER_ITEMS = [
    { emoji:'🥤', name:'COCA-COLA',      label:'Partenaire Officiel',  promo:'Disponible chez nos vendeurs',   badge:'SPONSOR'  },
    { emoji:'🍊', name:'FANTA',          label:'Partenaire Officiel',  promo:'Rafraîchissez-vous en Guinée',   badge:'SPONSOR'  },
    { emoji:'🦁', name:'LYON BUSINESS',  label:'Partenaire Premium',   promo:'Leader du commerce guinéen',     badge:'PREMIUM'  },
    { emoji:'📱', name:'MTN GUINÉE',     label:'Partenaire Télécom',   promo:'Internet partout en Guinée',     badge:'SPONSOR'  },
    { emoji:'🟠', name:'ORANGE GUINÉE',  label:'Partenaire Télécom',   promo:'Connectez-vous avec Orange',     badge:'SPONSOR'  },
    { emoji:'🏦', name:'BICIGUI',        label:'Partenaire Banque',    promo:'Banque & Solutions financières',  badge:'PARTENAIRE'},
    { emoji:'🍺', name:'SKOL BIÈRE',     label:'Partenaire Officiel',  promo:'La bière préférée de Guinée',    badge:'SPONSOR'  },
    { emoji:'🛢️', name:'TOTAL ÉNERGIES', label:'Partenaire Énergie',   promo:'Carburant et lubrifiants',       badge:'PARTENAIRE'},
    { emoji:'✈️', name:'AIR GUINÉE',     label:'Partenaire Transport', promo:'Voyagez partout en Afrique',     badge:'PARTENAIRE'},
    { emoji:'🏨', name:'HÔTEL NOOM',     label:'Partenaire Hôtellerie', promo:'Le meilleur hôtel de Conakry',  badge:'PREMIUM'  },
    { emoji:'🚗', name:'TOYOTA GUINÉE',  label:'Partenaire Auto',      promo:'Véhicules neufs et occasions',   badge:'SPONSOR'  },
    { emoji:'💊', name:'PHARMACI CENTRALE', label:'Santé',             promo:'Votre santé, notre priorité',    badge:'PARTENAIRE'},
    { emoji:'🎓', name:'LION BUSINESS',  label:'Formation Pro',        promo:'Formations certifiées en Guinée',badge:'PREMIUM'  },
    { emoji:'📺', name:'RTG / ESPACE FM',label:'Média Officiel',       promo:'Informez-vous chaque jour',      badge:'PARTENAIRE'},
    { emoji:'🛒', name:'SAYONMARKET',    label:'Publicité',            promo:'Publiez votre boutique ici !',   badge:'NOUS'     },
];

/* ---- RÉPONSES DU BOT IA ---- */
var SAYON_BOT_RESPONSES = [
    { keywords:['bonjour','salut','hello','bonsoir','hi','coucou'],           response:'Bonjour ! 👋 Bienvenue sur SayonMarket 🇬🇳. Comment puis-je vous aider ?' },
    { keywords:['prix','tarif','coût','combien','cher'],                       response:'Les prix sont fixés par nos vendeurs. Négociez directement via WhatsApp après avoir trouvé votre produit.' },
    { keywords:['livraison','livrer','envoyer','expédition','délai'],          response:'La livraison est organisée entre vous et le vendeur. Discutez des modalités sur WhatsApp.' },
    { keywords:['paiement','payer','mobile money','orange money','mtn money'], response:'Paiements via Mobile Money (Orange Money, MTN), espèces, ou tout accord avec le vendeur.' },
    { keywords:['boutique','ouvrir','commerçant','vendre','shop'],             response:'Pour ouvrir une boutique, créez un compte Commerçant. Abonnement : 20 000 GNF/mois.' },
    { keywords:['abonnement','mensuel','renouveler','expir'],                  response:'L\'abonnement commerçant est de 20 000 GNF/mois. Payez via Mobile Money ou contactez-nous sur WhatsApp.' },
    { keywords:['publier','poster','ajouter produit','annonce'],               response:'Connectez-vous en tant que Commerçant → bouton "Publier" → remplissez le formulaire. Simple !' },
    { keywords:['contact','aide','support','problème','help'],                 response:'Notre équipe vous répondra ici dès que possible. Ou contactez-nous via WhatsApp.' },
    { keywords:['guinée','guinea','conakry','africain'],                       response:'SayonMarket est le #1 marché digital de Guinée 🇬🇳 — Conakry, Kindia, Labé, Kankan et plus !' },
    { keywords:['merci','thanks','super','parfait','nickel'],                  response:'Avec plaisir ! 😊 N\'hésitez pas si vous avez d\'autres questions.' },
    { keywords:['inscription','inscrire','compte','register'],                 response:'Appuyez sur "Profil" → choisissez "Client" pour acheter ou "Commerçant" pour vendre.' },
    { keywords:['digital','logiciel','licence','ebook','formation','cours'],   response:'SayonMarket propose aussi des produits digitaux : logiciels, formations, ebooks, design et plus !' },
    { keywords:['garantie','retour','remboursement','échange'],                response:'Garantie et retours sont définis par chaque vendeur. Vérifiez avant d\'acheter.' },
    { keywords:['sécurité','arnaque','fiable','confiance'],                    response:'Privilégiez les vendeurs vérifiés (badge ✓), vérifiez les photos, ne payez qu\'à réception.' },
    { keywords:['mot de passe','password','oublié','connexion'],               response:'Cliquez sur "Mot de passe oublié ?" sur la page de connexion pour recevoir un code de réinitialisation.' },
];

var GRADIENTS = [
    'linear-gradient(135deg,#1565C0,#0D47A1)',
    'linear-gradient(135deg,#2E7D32,#388E3C)',
    'linear-gradient(135deg,#B71C1C,#C62828)',
    'linear-gradient(135deg,#4A148C,#6A1B9A)',
    'linear-gradient(135deg,#E65100,#F57C00)',
    'linear-gradient(135deg,#00695C,#00897B)',
    'linear-gradient(135deg,#37474F,#546E7A)',
    'linear-gradient(135deg,#880E4F,#AD1457)',
];

/* ============================================================
   PERSISTANCE LOCALE
   Toutes les données sont sauvegardées dans localStorage
   (remplacé par Firebase quand les clés sont configurées)
   ============================================================ */
function loadProducts()  { try { return JSON.parse(localStorage.getItem('sm_products')  || '[]'); } catch(e){ return []; } }
function loadShops()     { try { return JSON.parse(localStorage.getItem('sm_shops')     || '[]'); } catch(e){ return []; } }
function loadUsers()     { try { return JSON.parse(localStorage.getItem('sm_users')     || '[]'); } catch(e){ return []; } }
function loadFavorites() { try { return JSON.parse(localStorage.getItem('sm_favs')      || '[]'); } catch(e){ return []; } }
function loadCurrentUser(){ try { return JSON.parse(localStorage.getItem('sm_current')  || 'null'); } catch(e){ return null; } }

function saveProducts(arr)  { localStorage.setItem('sm_products', JSON.stringify(arr)); }
function saveShops(arr)     { localStorage.setItem('sm_shops',    JSON.stringify(arr)); }
function saveUsers(arr)     { localStorage.setItem('sm_users',    JSON.stringify(arr)); }
function saveFavorites(arr) { localStorage.setItem('sm_favs',     JSON.stringify(arr)); }
function saveCurrentUser(u) { localStorage.setItem('sm_current',  JSON.stringify(u));  }

function loadConversations()  { try { return JSON.parse(localStorage.getItem('sm_support')    || '[]'); } catch(e){ return []; } }
function saveConversations(a) { localStorage.setItem('sm_support', JSON.stringify(a)); }
function loadResetCodes()     { try { return JSON.parse(localStorage.getItem('sm_resets')     || '[]'); } catch(e){ return []; } }
function saveResetCodes(a)    { localStorage.setItem('sm_resets',  JSON.stringify(a)); }

/* ============================================================
   ÉTAT DE L'APPLICATION
   ============================================================ */
var State = {
    page:           'home',
    prevPage:       null,
    user:           loadCurrentUser(),   // { uid, name, email, accountType:'client'|'merchant', shopName, phone, location, ... }
    favorites:      loadFavorites(),
    products:       loadProducts(),      // tous les produits publiés
    shops:          loadShops(),         // tous les commerçants inscrits
    searchQuery:    '',
    searchTab:      'products',
    filterCat:      null,
    currentProduct: null,
    currentShop:    null,
    authMode:       'login',
    authType:       'client',            // type sélectionné lors de l'inscription
    selectedImages: [],
    myProductsTab:  'active',
    vendorProducts: [],
    resetEmail:     '',
    adminChatUid:   null,
};

/* ============================================================
   UTILITAIRES
   ============================================================ */
function $(id) { return document.getElementById(id); }

function setContent(html) {
    var main = $('main-content');
    if (!main) return;
    main.innerHTML = html;
    main.scrollTop = 0;
    setTimeout(function() { if (window.updateScrollFabs) window.updateScrollFabs(); }, 150);
}

function toast(msg, type, dur) {
    type = type || 'success'; dur = dur || 3000;
    var icons = { success:'fa-check-circle', error:'fa-times-circle', info:'fa-info-circle', wa:'fa-whatsapp' };
    var wrap = $('toast-wrap');
    if (!wrap) return;
    var t = document.createElement('div');
    t.className = 'toast toast-' + type;
    t.innerHTML = '<i class="fas '+(icons[type]||'fa-check-circle')+' toast-icon"></i><span class="toast-msg">'+escHtml(msg)+'</span>';
    wrap.appendChild(t);
    setTimeout(function(){
        t.classList.add('removing');
        setTimeout(function(){ if(t.parentNode) t.parentNode.removeChild(t); }, 300);
    }, dur);
}

function escHtml(s) {
    return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function formatPrice(n) {
    return Number(n).toLocaleString('fr-FR') + ' GNF';
}

function getInitials(name) {
    if (!name) return '?';
    return name.trim().split(/\s+/).slice(0,2).map(function(w){ return w[0].toUpperCase(); }).join('');
}

function getCatEmoji(id) {
    var c = CATEGORIES.find(function(x){ return x.id===id; });
    return c ? c.icon : '📦';
}
function getCatLabel(id) {
    var c = CATEGORIES.find(function(x){ return x.id===id; });
    return c ? c.label : id;
}
function getGradient() {
    return GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)];
}
function getShopColor(id) {
    var colors = ['#1565C0','#2E7D32','#B71C1C','#4A148C','#E65100','#00695C','#37474F','#880E4F','#F57F17','#0277BD'];
    var hash = 0;
    for (var i=0; i<id.length; i++) hash += id.charCodeAt(i);
    return colors[hash % colors.length];
}

function formatTime(iso) {
    var d = new Date(iso);
    return d.getHours().toString().padStart(2,'0') + ':' + d.getMinutes().toString().padStart(2,'0');
}
function formatDate(iso) {
    var d = new Date(iso);
    return d.toLocaleDateString('fr-FR', { day:'2-digit', month:'short' }) + ' ' + formatTime(iso);
}

function getBotResponse(text) {
    var t = text.toLowerCase();
    for (var i = 0; i < SAYON_BOT_RESPONSES.length; i++) {
        var entry = SAYON_BOT_RESPONSES[i];
        for (var j = 0; j < entry.keywords.length; j++) {
            if (t.indexOf(entry.keywords[j]) >= 0) return entry.response;
        }
    }
    return 'Je suis SayonBot 🤖, l\'assistant virtuel de SayonMarket 🇬🇳. Je ne comprends pas encore votre question, mais un administrateur vous répondra bientôt !';
}

function updateChatBadge() {
    var badge = $('chat-fab-badge');
    if (!badge || !State.user) { if (badge) badge.classList.add('hidden'); return; }
    var convs  = loadConversations();
    var unread;
    if (isAdmin()) {
        unread = convs.filter(function(c){
            var msgs = c.messages || [];
            return msgs.length > 0 && msgs[msgs.length-1].from === 'user';
        }).length;
    } else {
        var myConv = convs.find(function(c){ return c.uid === State.user.uid; });
        unread = myConv ? (myConv.unread || 0) : 0;
    }
    badge.textContent = unread;
    badge.classList.toggle('hidden', unread === 0);
}

function isMerchant() { return State.user && State.user.accountType === 'merchant'; }
function isClient()   { return State.user && State.user.accountType === 'client'; }
function isAdmin()    { return State.user && State.user.isAdmin === true; }

/* ---- Avatar HTML (photo ou initiales) ---- */
function avatarHtml(user, size, radius) {
    radius = radius || '50%';
    var sz = size || 60;
    var fs = Math.round(sz / 2.5);
    if (user && user.photo) {
        return '<div style="width:'+sz+'px;height:'+sz+'px;border-radius:'+radius+';overflow:hidden;flex-shrink:0">'+
            '<img src="'+user.photo+'" style="width:100%;height:100%;object-fit:cover" alt="photo">'+
        '</div>';
    }
    var name  = (user && (user.shopName || user.name)) || '?';
    var color = (user && user.color) || 'var(--green)';
    return '<div style="width:'+sz+'px;height:'+sz+'px;border-radius:'+radius+';background:'+color+';display:flex;align-items:center;justify-content:center;font-size:'+fs+'px;font-weight:900;color:white;flex-shrink:0">'+
        getInitials(name)+
    '</div>';
}

function isFav(id) { return State.favorites.indexOf(id) >= 0; }
function toggleFav(id) {
    var idx = State.favorites.indexOf(id);
    if (idx >= 0) { State.favorites.splice(idx,1); toast('Retiré des favoris','info'); }
    else          { State.favorites.push(id); toast('Ajouté aux favoris ❤️','success'); }
    saveFavorites(State.favorites);
    updateFavBadge();
    return isFav(id);
}
function updateFavBadge() {
    var dot = $('fav-dot');
    if (dot) dot.classList.toggle('hidden', State.favorites.length === 0);
}

function openWhatsApp(phone, productName) {
    var msg = encodeURIComponent(WA_MSG + '\n\nProduit : *' + productName + '*');
    window.open('https://wa.me/' + String(phone).replace(/\D/g,'') + '?text=' + msg, '_blank');
    toast('Ouverture de WhatsApp…', 'wa', 2000);
}

/* ============================================================
   PHOTO DE PROFIL
   ============================================================ */
window.triggerPhotoUpload = function() {
    var inp = $('profile-photo-input');
    if (inp) inp.click();
};
window.handleProfilePhoto = function(e) {
    var file = e.target.files[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) { toast('Photo trop grande (max 3MB)','error'); return; }
    var reader = new FileReader();
    reader.onload = function(ev) {
        var photo = ev.target.result;
        // Sauvegarder dans users
        var users = loadUsers();
        var idx   = users.findIndex(function(u){ return u.uid === State.user.uid; });
        if (idx >= 0) { users[idx].photo = photo; saveUsers(users); }
        State.user.photo = photo;
        saveCurrentUser(State.user);
        // Mettre à jour dans shops si commerçant
        if (isMerchant()) {
            var shops = loadShops();
            var si = shops.findIndex(function(s){ return s.id === State.user.uid; });
            if (si >= 0) { shops[si].photo = photo; saveShops(shops); State.shops = shops; }
        }
        toast('Photo de profil mise à jour ! 📸','success');
        renderProfile();
    };
    reader.readAsDataURL(file);
};

/* ============================================================
   BANNIÈRE DE BOUTIQUE (commerçants)
   ============================================================ */
window.triggerBannerUpload = function() {
    var inp = $('banner-input');
    if (inp) inp.click();
};
window.handleBannerUpload = function(e) {
    var file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast('Image trop grande (max 5MB)','error'); return; }
    var reader = new FileReader();
    reader.onload = function(ev) {
        var banner = ev.target.result;
        var shops  = loadShops();
        var si     = shops.findIndex(function(s){ return s.id === State.user.uid; });
        if (si >= 0) { shops[si].banner = banner; saveShops(shops); State.shops = shops; }
        State.user.shopBanner = banner;
        saveCurrentUser(State.user);
        toast('Bannière de boutique mise à jour ! 🖼️','success');
        renderSettings();
    };
    reader.readAsDataURL(file);
};

/* ============================================================
   RAPPEL ABONNEMENT MENSUEL (commerçants)
   ============================================================ */
function checkSubscription() {
    if (!isMerchant()) return;
    var users   = loadUsers();
    var me      = users.find(function(u){ return u.uid === State.user.uid; });
    if (!me) return;
    var created = new Date(me.createdAt || Date.now());
    var lastPay = me.lastPaidAt ? new Date(me.lastPaidAt) : created;
    var now     = new Date();
    var daysSince = Math.floor((now - lastPay) / 86400000);
    if (daysSince >= SUBSCRIPTION_DAYS) {
        showSubscriptionModal(daysSince);
    }
}

function showSubscriptionModal(days) {
    var existing = $('sub-modal');
    if (existing) return;
    var modal = document.createElement('div');
    modal.id  = 'sub-modal';
    modal.className = 'payment-modal';
    modal.innerHTML =
        '<div class="payment-modal-body">'+
        '<div style="text-align:center;margin-bottom:20px">'+
            '<div style="font-size:56px;margin-bottom:12px">💳</div>'+
            '<h2 style="font-size:20px;font-weight:900;margin-bottom:6px">Abonnement dû</h2>'+
            '<p style="color:var(--txt3);font-size:13px;line-height:1.6">Votre abonnement mensuel est échu depuis <strong style="color:var(--red)">'+days+' jours</strong>.</p>'+
        '</div>'+
        '<div style="background:var(--card);border-radius:var(--radius-xl);padding:16px;margin-bottom:20px;border:1px solid var(--border)">'+
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">'+
                '<span style="color:var(--txt2);font-size:13px">Abonnement Boutique</span>'+
                '<span style="color:var(--yellow);font-weight:900;font-size:18px">'+formatPrice(SUBSCRIPTION_PRICE)+'</span>'+
            '</div>'+
            '<div style="display:flex;justify-content:space-between;align-items:center">'+
                '<span style="color:var(--txt2);font-size:13px">Durée</span>'+
                '<span style="color:var(--txt);font-weight:700">1 mois</span>'+
            '</div>'+
        '</div>'+
        '<p style="font-size:12px;color:var(--txt3);text-align:center;margin-bottom:16px">'+
            'Payez via Mobile Money ou contactez-nous sur WhatsApp pour renouveler votre boutique.'+
        '</p>'+
        '<div style="display:flex;flex-direction:column;gap:10px">'+
            '<button class="btn-whatsapp" onclick="payViaWhatsApp()"><i class="fab fa-whatsapp"></i> Payer via WhatsApp</button>'+
            '<button class="btn-secondary" onclick="closeSubModal()">Rappeler plus tard</button>'+
        '</div>'+
        '</div>';
    document.body.appendChild(modal);
}

window.payViaWhatsApp = function() {
    var msg = encodeURIComponent('Bonjour SayonMarket, je souhaite renouveler mon abonnement boutique ('+formatPrice(SUBSCRIPTION_PRICE)+'/mois). Mon compte : '+State.user.email);
    window.open('https://wa.me/'+ADMIN_EMAIL.replace('@gmail.com','')+'?text='+msg, '_blank');
    closeSubModal();
    toast('Contactez l\'admin pour confirmer le paiement','info',4000);
};
window.closeSubModal = function() {
    var m = $('sub-modal');
    if (m) m.remove();
};

/* ============================================================
   TICKER PUBLICITAIRE
   ============================================================ */
function initTicker() {
    var track = $('ticker-track');
    if (!track) return;

    // Construire les items
    var itemsHtml = TICKER_ITEMS.map(function(item) {
        var badgeColors = { SPONSOR:'#FCD116', PREMIUM:'#FFD700', PARTENAIRE:'#90EE90', NOUS:'#25D366' };
        var badgeColor  = badgeColors[item.badge] || '#FCD116';
        return '<div class="ticker-item">'+
            '<span style="font-size:16px">'+item.emoji+'</span>'+
            '<span class="ticker-sponsor">'+item.name+'</span>'+
            '<span class="t-badge" style="color:'+badgeColor+'">'+item.badge+'</span>'+
            '<span class="ticker-promo">'+escHtml(item.promo)+'</span>'+
            '<span class="ticker-dot"></span>'+
        '</div>';
    }).join('');

    // Dupliquer pour boucle infinie
    track.innerHTML = itemsHtml + itemsHtml;
}

/* ============================================================
   SCROLL BUTTONS
   ============================================================ */
function initScrollButton() {
    var main    = $('main-content');
    var upBtn   = $('scroll-up-btn');
    var downBtn = $('scroll-down-btn');
    if (!main) return;

    function updateFabs() {
        var st = main.scrollTop;
        var sh = main.scrollHeight;
        var ch = main.clientHeight;
        var scrollable = sh > ch + 50;
        if (upBtn)   upBtn.classList.toggle('hidden',   st < 180);
        if (downBtn) downBtn.classList.toggle('hidden', !scrollable || st + ch >= sh - 80);
    }

    main.addEventListener('scroll', updateFabs);
    window.updateScrollFabs = updateFabs;
    updateFabs();
}

window.scrollToTop = function() {
    var main = $('main-content');
    if (main) main.scrollTo({ top: 0, behavior: 'smooth' });
};

window.scrollToBottom = function() {
    var main = $('main-content');
    if (main) main.scrollTo({ top: main.scrollHeight, behavior: 'smooth' });
};

function addScrollArrows()    { /* géré globalement par scroll-fab-group */ }
function removeScrollArrows() { /* géré globalement par scroll-fab-group */ }
window.arrowScroll = function(dir) {
    var main = $('main-content');
    if (main) main.scrollBy({ top: dir * 300, behavior: 'smooth' });
};

/* ============================================================
   AUTH — Inscription / Connexion
   ============================================================ */
function doRegister(name, email, password, accountType, extra) {
    var users = loadUsers();
    if (users.find(function(u){ return u.email === email; })) {
        throw new Error('Cet email est déjà utilisé.');
    }
    var uid  = 'uid_' + Date.now() + '_' + Math.random().toString(36).slice(2);
    var user = {
        uid:         uid,
        name:        name,
        email:       email,
        password:    password,   // en prod, Firebase gère le hash
        accountType: accountType,
        createdAt:   new Date().toISOString(),
    };
    if (accountType === 'merchant') {
        user.shopName = extra.shopName || name;
        user.phone    = extra.phone    || '';
        user.location = extra.location || 'Conakry';
        user.verified = false;
        user.products = 0;
        user.subscribers = 0;
        user.rating   = 0;
        user.initials = getInitials(extra.shopName || name);
        user.color    = getShopColor(uid);
        // Ajouter la boutique dans la liste
        var shops = loadShops();
        shops.push({
            id:          uid,
            name:        user.shopName,
            location:    user.location,
            products:    0,
            subscribers: 0,
            rating:      0,
            reviews:     0,
            whatsapp:    user.phone,
            verified:    false,
            initials:    user.initials,
            color:       user.color,
            desc:        extra.desc || 'Boutique sur SayonMarket 🇬🇳',
        });
        saveShops(shops);
        State.shops = shops;
    }
    users.push(user);
    saveUsers(users);
    var sessionUser = Object.assign({}, user);
    delete sessionUser.password;
    saveCurrentUser(sessionUser);
    State.user = sessionUser;
    return sessionUser;
}

function doLogin(email, password) {
    // Connexion admin
    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
        var adminUser = { uid:'admin_sayon224dev', name:'Sayon224Dev', email:ADMIN_EMAIL, accountType:'admin', isAdmin:true };
        saveCurrentUser(adminUser);
        State.user = adminUser;
        return adminUser;
    }
    var users = loadUsers();
    var user  = users.find(function(u){ return u.email === email && u.password === password; });
    if (!user) throw new Error('Email ou mot de passe incorrect.');
    if (user.banned) throw new Error('⛔ Compte suspendu. Contactez l\'administrateur SayonMarket.');
    var sessionUser = Object.assign({}, user);
    delete sessionUser.password;
    saveCurrentUser(sessionUser);
    State.user = sessionUser;
    return sessionUser;
}

function doLogout() {
    State.user = null;
    localStorage.removeItem('sm_current');
    updateNavForUser();
    navigate('home');
    toast('Déconnexion réussie', 'info');
}

/* ============================================================
   RÉINITIALISATION DU MOT DE PASSE PAR CODE
   ============================================================ */
function doRequestReset(email) {
    var users = loadUsers();
    var user  = users.find(function(u){ return u.email === email; });
    if (!user) throw new Error('Aucun compte associé à cet email.');
    var code  = String(Math.floor(100000 + Math.random() * 900000));
    var codes = loadResetCodes().filter(function(c){ return c.email !== email; });
    codes.push({ email:email, code:code, expiresAt: Date.now() + 15 * 60 * 1000 });
    saveResetCodes(codes);
    return code;
}

function doVerifyReset(email, code, newPassword) {
    var codes = loadResetCodes();
    var entry = codes.find(function(c){ return c.email === email && c.code === code; });
    if (!entry)                   throw new Error('Code incorrect. Vérifiez et réessayez.');
    if (Date.now() > entry.expiresAt) throw new Error('Code expiré (15 min). Demandez un nouveau code.');
    var users = loadUsers();
    var idx   = users.findIndex(function(u){ return u.email === email; });
    if (idx < 0) throw new Error('Compte introuvable.');
    users[idx].password = newPassword;
    saveUsers(users);
    saveResetCodes(codes.filter(function(c){ return c.email !== email; }));
}

function showResetCodeModal(email, code) {
    var old = $('reset-code-modal');
    if (old) old.remove();
    var m = document.createElement('div');
    m.id = 'reset-code-modal';
    m.className = 'payment-modal';
    m.innerHTML =
        '<div class="payment-modal-body" style="text-align:center">'+
        '<div style="font-size:52px;margin-bottom:12px">📧</div>'+
        '<h2 style="font-size:18px;font-weight:900;margin-bottom:6px">Code de réinitialisation</h2>'+
        '<p style="font-size:13px;color:var(--txt3);margin-bottom:20px">Envoyé à : <strong style="color:var(--txt)">'+escHtml(email)+'</strong></p>'+
        '<div style="background:var(--card);border-radius:var(--radius-xl);padding:22px;margin-bottom:16px;border:2px dashed var(--green)">'+
            '<p style="font-size:11px;color:var(--txt3);margin-bottom:8px;text-transform:uppercase;letter-spacing:.5px">Votre code</p>'+
            '<div style="font-size:38px;font-weight:900;letter-spacing:10px;color:var(--yellow);font-family:monospace">'+code+'</div>'+
            '<p style="font-size:11px;color:var(--txt3);margin-top:8px">⏱ Valide 15 minutes</p>'+
        '</div>'+
        '<p style="font-size:11px;color:var(--txt3);margin-bottom:20px;line-height:1.5">⚠️ Mode démo : le code s\'affiche ici.<br>En production, il sera envoyé sur votre Gmail.</p>'+
        '<button class="btn-primary" onclick="var m=$$(\'reset-code-modal\');if(m)m.remove();setAuthMode(\'reset-verify\')">'+
            '<i class="fas fa-arrow-right"></i> J\'ai mon code, continuer'+
        '</button>'+
        '</div>';
    // Fix onclick: use regular syntax
    m.querySelector('.btn-primary').onclick = function() {
        var modal = $('reset-code-modal');
        if (modal) modal.remove();
        setAuthMode('reset-verify');
    };
    document.body.appendChild(m);
}

function renderAuthResetRequest() {
    setContent(
        '<div class="auth-page page-enter">'+
        '<div class="auth-logo"><div class="flag">🔑</div>'+
            '<h1><span>Mot de</span><span> passe ?</span></h1>'+
            '<p>Entrez votre email pour recevoir un code</p>'+
        '</div>'+
        '<div class="auth-form">'+
        formInput('Adresse email *','fa-envelope','email','reset-email','exemple@gmail.com',true)+
        '<button class="btn-primary" id="reset-req-btn" onclick="handleResetRequest()" style="background:linear-gradient(135deg,var(--red),var(--red-dark))">'+
            '<i class="fas fa-paper-plane"></i> Envoyer le code'+
        '</button>'+
        '</div>'+
        '<p style="text-align:center;font-size:13px;color:var(--txt3);margin-top:24px">'+
            '<button onclick="setAuthMode(\'login\')" style="color:var(--green);font-weight:700;background:none;border:none;cursor:pointer">'+
                '<i class="fas fa-arrow-left"></i> Retour à la connexion'+
            '</button>'+
        '</p>'+
        '</div>'
    );
    setTimeout(function(){ var i=$('reset-email'); if(i) i.focus(); }, 100);
}

function renderAuthResetVerify() {
    setContent(
        '<div class="auth-page page-enter">'+
        '<div class="auth-logo"><div class="flag">✅</div>'+
            '<h1><span>Nouveau</span><span> code</span></h1>'+
            '<p>Code envoyé à '+escHtml(State.resetEmail)+'</p>'+
        '</div>'+
        '<div style="background:rgba(0,154,68,.08);border:1px solid rgba(0,154,68,.2);border-radius:var(--radius-xl);padding:14px;margin-bottom:20px;text-align:center">'+
            '<p style="font-size:13px;color:var(--txt2)">📧 Entrez le code à 6 chiffres reçu, puis définissez votre nouveau mot de passe.</p>'+
        '</div>'+
        '<div class="auth-form">'+
        formInput('Code de réinitialisation *','fa-key','text','reset-code','6 chiffres',true)+
        formInput('Nouveau mot de passe *','fa-lock','password','reset-newpwd','Min. 6 caractères',true)+
        formInput('Confirmer le mot de passe *','fa-lock','password','reset-confirmpwd','Répétez le mot de passe',true)+
        '<button class="btn-primary" onclick="handleResetVerify()" style="background:linear-gradient(135deg,var(--green),var(--green-dark))">'+
            '<i class="fas fa-check-circle"></i> Réinitialiser le mot de passe'+
        '</button>'+
        '</div>'+
        '<p style="text-align:center;font-size:13px;color:var(--txt3);margin-top:16px">'+
            '<button onclick="setAuthMode(\'reset-request\')" style="color:var(--txt3);background:none;border:none;cursor:pointer">← Changer d\'email</button>'+
        '</p>'+
        '</div>'
    );
}

window.handleResetRequest = function() {
    var emailEl = $('reset-email');
    if (!emailEl) return;
    var email = emailEl.value.trim();
    if (!email) { toast('Entrez votre adresse email','error'); return; }
    var btn = $('reset-req-btn');
    if (btn) { btn.disabled=true; btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Envoi en cours…'; }
    try {
        var users    = loadUsers();
        var userObj  = users.find(function(u){ return u.email === email; });
        var code     = doRequestReset(email); // valide l'email et génère le code
        State.resetEmail = email;

        if (EMAILJS_ENABLED && typeof emailjs !== 'undefined') {
            emailjs.init(EMAILJS_PUBLIC_KEY);
            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                to_name:    userObj ? userObj.name : 'Utilisateur',
                to_email:   email,
                reset_code: code,
                expiry:     '15 minutes'
            }).then(function() {
                toast('Code envoyé sur votre Gmail ! 📧 Vérifiez votre boîte.', 'success', 5000);
                if (btn) { btn.disabled=false; btn.innerHTML='<i class="fas fa-paper-plane"></i> Envoyer le code'; }
                setAuthMode('reset-verify');
            }).catch(function() {
                // Fallback: afficher le code dans la modale
                if (btn) { btn.disabled=false; btn.innerHTML='<i class="fas fa-paper-plane"></i> Envoyer le code'; }
                showResetCodeModal(email, code);
            });
        } else {
            // Mode démo : afficher le code localement
            if (btn) { btn.disabled=false; btn.innerHTML='<i class="fas fa-paper-plane"></i> Envoyer le code'; }
            showResetCodeModal(email, code);
        }
    } catch(err) {
        toast(err.message, 'error');
        if (btn) { btn.disabled=false; btn.innerHTML='<i class="fas fa-paper-plane"></i> Envoyer le code'; }
    }
};

window.handleResetVerify = function() {
    var code    = $('reset-code')       ? $('reset-code').value.trim()      : '';
    var newPwd  = $('reset-newpwd')     ? $('reset-newpwd').value           : '';
    var confPwd = $('reset-confirmpwd') ? $('reset-confirmpwd').value       : '';
    if (!code || !newPwd || !confPwd) { toast('Remplissez tous les champs','error'); return; }
    if (newPwd !== confPwd)           { toast('Les mots de passe ne correspondent pas','error'); return; }
    if (newPwd.length < 6)           { toast('Mot de passe trop court (min. 6 caractères)','error'); return; }
    try {
        doVerifyReset(State.resetEmail, code, newPwd);
        toast('Mot de passe réinitialisé avec succès ! 🎉','success', 4000);
        State.resetEmail = '';
        State.authMode = 'login';
        navigate('auth');
    } catch(err) {
        toast(err.message, 'error');
    }
};

/* ============================================================
   OPÉRATIONS PRODUITS
   ============================================================ */
function addProduct(data) {
    if (!isMerchant()) throw new Error('Compte commerçant requis.');
    var product = {
        id:       'prd_' + Date.now(),
        name:     data.name,
        price:    Number(data.price),
        category: data.category,
        state:    data.state,
        location: data.location,
        whatsapp: data.whatsapp,
        desc:     data.desc,
        stock:    Number(data.stock) || 1,
        shopId:   State.user.uid,
        shopName: State.user.shopName,
        shopColor:State.user.color,
        shopInitials: State.user.initials,
        shopVerified: State.user.verified || false,
        views:    0,
        contacts: 0,
        isNew:    true,
        isPromo:  false,
        status:   'active',
        emoji:    getCatEmoji(data.category),
        gradient: getGradient(),
        publishedAt: new Date().toISOString(),
        imageData: data.imageData || null,   // base64 de la 1ère photo
    };
    var all = loadProducts();
    all.unshift(product);
    saveProducts(all);
    State.products = all;
    // Mettre à jour compteur boutique
    var shops = loadShops();
    var shop  = shops.find(function(s){ return s.id === State.user.uid; });
    if (shop) { shop.products = (shop.products||0) + 1; saveShops(shops); State.shops = shops; }
    return product;
}

function deleteProduct(id) {
    var all = loadProducts().filter(function(p){ return !(p.id===id && p.shopId===State.user.uid); });
    saveProducts(all);
    State.products = all;
    // Mettre à jour compteur boutique
    var shops = loadShops();
    var shop  = shops.find(function(s){ return s.id === State.user.uid; });
    if (shop && shop.products > 0) { shop.products--; saveShops(shops); State.shops = shops; }
}

function getVendorProducts() {
    if (!State.user) return [];
    return loadProducts().filter(function(p){ return p.shopId === State.user.uid; });
}

/* ============================================================
   ROUTER
   ============================================================ */
function navigate(page, id) {
    State.prevPage = State.page;
    State.page     = page;
    State.products = loadProducts();
    State.shops    = loadShops();
    if (id) {
        if (page === 'product') State.currentProduct = State.products.find(function(p){ return p.id===id; });
        if (page === 'shop')    State.currentShop    = State.shops.find(function(s){ return s.id===id; });
    }
    renderPage(page);
    updateNav(page);
    updateChatBadge();
}
window.navigate = navigate;

function goBack() {
    navigate(State.prevPage || 'home');
}
window.goBack = goBack;

function updateNav(page) {
    var innerPages = ['home','search','add-product','favorites','profile'];
    document.querySelectorAll('.nav-item').forEach(function(btn){
        btn.classList.toggle('active', btn.dataset.page === page);
    });
    var backBtn  = $('back-btn');
    var logoWrap = $('header-logo-wrap');
    var titleEl  = $('page-title-el');
    var titles = {
        'search':'Rechercher','product':'Détail Produit','shop':'Boutique',
        'add-product':'Publier un Produit','my-products':'Mes Produits',
        'dashboard':'Mon Espace','favorites':'Mes Favoris','profile':'Mon Profil',
        'auth':'Connexion','categories':'Catégories','messages':'Messages',
        'shops':'Boutiques','stats':'Statistiques','settings':'Paramètres',
        'admin':'👑 Administration',
        'support':'🤖 Support IA'
    };
    if (innerPages.indexOf(page) >= 0) {
        if (backBtn)  backBtn.classList.add('hidden');
        if (logoWrap) logoWrap.classList.remove('hidden');
        if (titleEl)  titleEl.classList.add('hidden');
    } else {
        if (backBtn)  backBtn.classList.remove('hidden');
        if (logoWrap) logoWrap.classList.add('hidden');
        if (titleEl) { titleEl.textContent = titles[page] || 'SayonMarket'; titleEl.classList.remove('hidden'); }
    }
}

function updateNavForUser() {
    updateFavBadge();
    updateChatBadge();
    // Icône profil
    document.querySelectorAll('[data-page="profile"] i').forEach(function(i){
        i.className = State.user ? 'fas fa-user-check' : 'fas fa-user';
    });
    // Bouton publier — visible seulement pour commerçants
    var pubBtn = document.querySelector('.nav-publish');
    if (pubBtn) {
        if (isMerchant()) {
            pubBtn.style.opacity = '1';
            pubBtn.style.pointerEvents = 'auto';
        } else {
            pubBtn.style.opacity = State.user ? '0.4' : '0.6';
        }
    }
}

/* ============================================================
   RENDUS PARTAGÉS
   ============================================================ */
function isDigitalCategory(catId) {
    var c = CATEGORIES.find(function(x){ return x.id===catId; });
    return c && c.digital;
}

function renderProductCard(p) {
    var grad    = p.gradient || getGradient();
    var emoji   = p.emoji    || getCatEmoji(p.category);
    var digital = isDigitalCategory(p.category);
    var imgEl   = p.imageData
        ? '<img src="'+p.imageData+'" alt="'+escHtml(p.name)+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'
        : '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:52px">'+emoji+'</div>';
    return '<div class="product-card" onclick="navigate(\'product\',\''+p.id+'\')">'+
        '<div class="product-img-wrap" style="background:'+grad+'">'+
            imgEl+
            (p.isNew    ? '<span class="product-badge badge-new">Nouveau</span>'  : '')+
            (p.isPromo  ? '<span class="product-badge badge-promo">Promo</span>'  : '')+
            (digital    ? '<span class="product-badge" style="background:linear-gradient(135deg,#4A148C,#6A1B9A);color:white;left:auto;right:8px;top:8px">💿 Digital</span>' : '')+
            '<button class="fav-btn-card '+(isFav(p.id)?'active':'')+'" onclick="event.stopPropagation();handleFavCard(this,\''+p.id+'\')" style="'+(digital?'top:40px':'')+'" >'+
                '<i class="fas fa-heart"></i>'+
            '</button>'+
        '</div>'+
        '<div class="product-info">'+
            '<p class="product-name">'+escHtml(p.name)+'</p>'+
            '<p class="product-price">'+formatPrice(p.price)+'</p>'+
            (digital
                ? '<p class="product-location" style="color:var(--green)"><i class="fas fa-cloud-download-alt"></i>Livraison digitale</p>'
                : '<p class="product-location"><i class="fas fa-map-marker-alt"></i>'+escHtml(p.location)+'</p>')+
            '<p class="product-views"><i class="fas fa-eye"></i>'+(p.views||0)+' vues</p>'+
        '</div>'+
    '</div>';
}

window.handleFavCard = function(btn, id) {
    btn.classList.toggle('active', toggleFav(id));
};
window.handleFavDetail = function(id) {
    var active = toggleFav(id);
    var btn = $('fav-detail-btn');
    if (btn) btn.classList.toggle('active', active);
};
window.openWhatsApp = openWhatsApp;
window.toast = toast;

function renderShopCard(shop) {
    return '<div class="shop-card" onclick="navigate(\'shop\',\''+shop.id+'\')">'+
        '<div class="shop-avatar" style="background:'+shop.color+'">'+shop.initials+'</div>'+
        '<div class="shop-info">'+
            '<div class="shop-name-row">'+
                '<span class="shop-name">'+escHtml(shop.name)+'</span>'+
                (shop.verified ? '<i class="fas fa-check-circle verified-icon"></i>' : '')+
            '</div>'+
            '<p class="shop-location"><i class="fas fa-map-marker-alt" style="font-size:9px;color:var(--red)"></i> '+escHtml(shop.location)+'</p>'+
            '<div class="shop-stats">'+
                '<span class="shop-stat"><span>'+shop.products+'</span> produits</span>'+
                (shop.rating > 0 ? '<span class="shop-stat"><span>'+shop.rating+'</span> ⭐</span>' : '')+
            '</div>'+
        '</div>'+
        '<i class="fas fa-chevron-right shop-arrow"></i>'+
    '</div>';
}

function renderEmpty(title, sub, icon, actionLabel, actionFn) {
    icon = icon || '📦';
    var btn = actionLabel
        ? '<button class="btn-primary" style="max-width:240px" onclick="'+actionFn+'"><i class="fas fa-arrow-right"></i> '+actionLabel+'</button>'
        : '<button class="btn-primary" style="max-width:220px" onclick="navigate(\'home\')"><i class="fas fa-home"></i> Retour à l\'accueil</button>';
    return '<div class="empty-state">'+
        '<div class="empty-icon">'+icon+'</div>'+
        '<h3 class="empty-title">'+title+'</h3>'+
        '<p class="empty-sub">'+sub+'</p>'+btn+
    '</div>';
}

function formInput(label, faIcon, type, id, placeholder, required, val) {
    var fabPrefix = ['fa-whatsapp'].indexOf(faIcon) >= 0 ? 'fab' : 'fas';
    return '<div class="form-group">'+
        '<label class="form-label">'+label+'</label>'+
        '<div class="form-input-wrap">'+
            '<i class="'+fabPrefix+' '+faIcon+'"></i>'+
            '<input type="'+type+'" id="'+id+'" placeholder="'+escHtml(placeholder)+'" '+(required?'required':'')+' '+(val?'value="'+escHtml(val)+'"':'')+' '+(type==='number'?'min="0"':'')+'>'+
        '</div>'+
    '</div>';
}

/* ============================================================
   PAGE : ACCUEIL
   ============================================================ */
function renderHome() {
    var all = loadProducts();
    State.products = all;

    var shown = State.filterCat
        ? all.filter(function(p){ return p.category===State.filterCat && p.status==='active'; })
        : all.filter(function(p){ return p.status==='active'; });

    var totalActive = all.filter(function(p){ return p.status==='active'; }).length;
    var homeCatTiles = '<div class="home-cat-tile '+(State.filterCat?'':'active')+'" onclick="filterByCat(null)"><span class="hct-icon">🔥</span><span class="hct-name">Tout</span><span class="hct-count">'+totalActive+'</span></div>';
    CATEGORIES.slice(0, 6).forEach(function(c){
        var cnt = all.filter(function(p){ return p.status==='active' && p.category===c.id; }).length;
        homeCatTiles += '<div class="home-cat-tile '+(State.filterCat===c.id?'active':'')+'" onclick="filterByCat(\''+c.id+'\')"><span class="hct-icon">'+c.icon+'</span><span class="hct-name">'+c.label+'</span><span class="hct-count">'+cnt+'</span></div>';
    });
    homeCatTiles += '<div class="home-cat-tile" onclick="navigate(\'categories\')"><span class="hct-icon">📋</span><span class="hct-name">Toutes</span><span class="hct-count">+'+CATEGORIES.length+'</span></div>';

    // Section produits : vide ou grille
    var productsSection;
    if (shown.length === 0) {
        if (isMerchant()) {
            productsSection = renderEmpty(
                'Aucun produit encore',
                'Soyez le premier à publier un produit sur SayonMarket !',
                '🛍️',
                'Publier mon premier produit',
                "navigate('add-product')"
            );
        } else {
            productsSection = renderEmpty(
                'Aucun produit disponible',
                'Les commerçants de Guinée n\'ont pas encore publié de produits. Revenez bientôt !',
                '🛒',
                State.user ? '' : 'Rejoindre comme commerçant',
                State.user ? '' : "setAuthType('merchant');navigate('auth')"
            );
        }
    } else {
        productsSection = '<div class="product-grid">'+shown.map(renderProductCard).join('')+'</div>';
    }

    // Boutiques vedettes
    var shops = loadShops().filter(function(s){ return s.products > 0; }).slice(0,3);
    var shopsSection = shops.length
        ? '<div class="section-header"><h2 class="section-title">Boutiques Vedettes</h2><button class="section-link" onclick="navigate(\'shops\')">Voir tout</button></div><div class="shop-list">'+shops.map(renderShopCard).join('')+'</div>'
        : '';

    setContent(
        '<div class="page-enter">'+
        // HERO
        '<div class="hero-banner">'+
            '<div class="hero-content">'+
                '<div class="hero-badge"><i class="fas fa-fire"></i> #1 en Guinée</div>'+
                '<h1 class="hero-title">Achetez et vendez<br>en toute <span class="hl">confiance</span></h1>'+
                '<p class="hero-sub">Le plus grand marché digital de Guinée 🇬🇳</p>'+
                '<button class="hero-btn" onclick="navigate(\'search\')"><i class="fas fa-search"></i> Explorer</button>'+
            '</div>'+
            '<div class="hero-flag">🇬🇳</div>'+
        '</div>'+
        // STATS
        '<div class="stats-bar">'+
            '<div class="stat-item"><span class="stat-val">'+all.length+'</span><span class="stat-label">Produits</span></div>'+
            '<div class="stat-item"><span class="stat-val">'+State.shops.length+'</span><span class="stat-label">Boutiques</span></div>'+
            '<div class="stat-item"><span class="stat-val">'+VILLES.length+'</span><span class="stat-label">Villes</span></div>'+
        '</div>'+
        // CTA POUR NON CONNECTÉS
        (!State.user ?
            '<div style="display:flex;gap:10px;padding:0 12px 16px">'+
                '<button class="btn-primary" style="flex:1" onclick="setAuthType(\'client\');navigate(\'auth\')"><i class="fas fa-user"></i> Compte Client</button>'+
                '<button class="btn-primary" style="flex:1;background:linear-gradient(135deg,var(--red),var(--red-dark))" onclick="setAuthType(\'merchant\');navigate(\'auth\')"><i class="fas fa-store"></i> Ouvrir Boutique</button>'+
            '</div>'
        : (isMerchant() ?
            '<div style="padding:0 12px 16px"><button class="btn-primary" style="background:linear-gradient(135deg,var(--red),var(--yellow))" onclick="navigate(\'add-product\')"><i class="fas fa-plus"></i> Publier un produit</button></div>'
        : ''
        ))+
        // CATÉGORIES (grille 4 colonnes, style e-commerce)
        '<div class="section-header"><h2 class="section-title">Catégories</h2><button class="section-link" onclick="navigate(\'categories\')">Voir tout</button></div>'+
        '<div class="home-cat-grid">'+homeCatTiles+'</div>'+
        // PRODUITS
        '<div class="section-header">'+
            '<h2 class="section-title">'+(State.filterCat ? getCatLabel(State.filterCat) : 'Produits')+'</h2>'+
            (shown.length ? '<span style="font-size:13px;color:var(--txt3)">'+shown.length+' résultat'+(shown.length>1?'s':'')+'</span>' : '')+
        '</div>'+
        productsSection+
        // BOUTIQUES
        shopsSection+
        '<div class="app-footer"><p class="powered-by">🇬🇳 <strong>SayonMarket</strong> — Powered by <strong>sayon224dev</strong> <span>© 2025</span></p></div>'+
        '</div>'
    );
}

window.filterByCat = function(cat) { State.filterCat = cat; renderHome(); };
window.setAuthType = function(type) { State.authType = type; };

/* ============================================================
   PAGE : RECHERCHE
   ============================================================ */
function renderSearch() {
    addScrollArrows();
    var tab = State.searchTab;
    var filterChips = '<div class="filter-chip '+(State.filterCat?'':'active')+'" onclick="setFilterCat(null)">🔥 Tout</div>';
    CATEGORIES.forEach(function(c){ filterChips += '<div class="filter-chip '+(State.filterCat===c.id?'active':'')+'" onclick="setFilterCat(\''+c.id+'\')">'+c.icon+' '+c.label+'</div>'; });

    setContent(
        '<div class="page-enter">'+
        '<div class="search-header">'+
            '<div class="search-input-wrap">'+
                '<i class="fas fa-search"></i>'+
                '<input id="search-input" type="search" placeholder="Rechercher produit, boutique…" value="'+escHtml(State.searchQuery)+'" autocomplete="off">'+
                '<button onclick="clearSearch()" style="color:var(--txt3);font-size:14px;padding:4px"><i class="fas fa-times"></i></button>'+
            '</div>'+
            '<div class="search-tabs">'+
                '<button class="search-tab '+(tab==='products'?'active':'')+'" onclick="setSearchTab(\'products\')">Produits</button>'+
                '<button class="search-tab '+(tab==='shops'?'active':'')+'" onclick="setSearchTab(\'shops\')">Boutiques</button>'+
            '</div>'+
            '<div class="filter-row">'+filterChips+'</div>'+
        '</div>'+
        '<div id="search-results"></div>'+
        '</div>'
    );
    doSearch(State.searchQuery);
    setTimeout(function(){
        var inp = $('search-input');
        if (inp) { inp.focus(); inp.addEventListener('input', function(){ State.searchQuery=this.value; doSearch(this.value); }); }
    }, 100);
}

window.clearSearch  = function()  { State.searchQuery=''; renderSearch(); };
window.setSearchTab = function(t) { State.searchTab=t; renderSearch(); };
window.setFilterCat = function(c) { State.filterCat=c; renderSearch(); };

function doSearch(q) {
    var container = $('search-results');
    if (!container) return;
    var ql = q.toLowerCase();
    var all = loadProducts().filter(function(p){ return p.status==='active'; });

    if (State.searchTab === 'products') {
        var res = all;
        if (ql)              res = res.filter(function(p){ return p.name.toLowerCase().indexOf(ql)>=0 || (p.desc||'').toLowerCase().indexOf(ql)>=0 || (p.location||'').toLowerCase().indexOf(ql)>=0; });
        if (State.filterCat) res = res.filter(function(p){ return p.category===State.filterCat; });
        container.innerHTML =
            '<p class="results-count">'+res.length+' résultat'+(res.length!==1?'s':'')+' trouvé'+(res.length!==1?'s':'')+'</p>'+
            (res.length ? '<div class="product-grid">'+res.map(renderProductCard).join('')+'</div>'
                        : renderEmpty('Aucun produit trouvé','Essayez un autre mot-clé ou catégorie','📦'));
    } else {
        var shops = loadShops();
        if (ql) shops = shops.filter(function(s){ return s.name.toLowerCase().indexOf(ql)>=0 || s.location.toLowerCase().indexOf(ql)>=0; });
        container.innerHTML =
            '<p class="results-count">'+shops.length+' boutique'+(shops.length!==1?'s':'')+' trouvée'+(shops.length!==1?'s':'')+'</p>'+
            (shops.length ? '<div class="shop-list" style="padding:0 12px 12px">'+shops.map(renderShopCard).join('')+'</div>'
                          : renderEmpty('Aucune boutique','Aucune boutique enregistrée pour le moment','🏪'));
    }
}

/* ============================================================
   PAGE : DÉTAIL PRODUIT
   ============================================================ */
function renderProduct(p) {
    if (!p) { navigate('home'); return; }
    // Incrémenter vues
    var all = loadProducts();
    var idx = all.findIndex(function(x){ return x.id===p.id; });
    if (idx >= 0) { all[idx].views = (all[idx].views||0)+1; saveProducts(all); p = all[idx]; }

    var fav = isFav(p.id);
    var imgEl = p.imageData
        ? '<img src="'+p.imageData+'" alt="'+escHtml(p.name)+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'
        : '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:100px">'+(p.emoji||getCatEmoji(p.category))+'</div>';

    setContent(
        '<div class="product-detail">'+
        '<div class="product-images-carousel" style="background:'+(p.gradient||getGradient())+'">'+imgEl+'</div>'+
        '<div class="product-detail-body">'+
            '<div class="detail-category-tag"><span>'+getCatEmoji(p.category)+'</span><span>'+getCatLabel(p.category)+'</span></div>'+
            '<h1 class="detail-title">'+escHtml(p.name)+'</h1>'+
            '<div class="detail-price">'+formatPrice(p.price)+'</div>'+
            '<div class="detail-meta-row">'+
                '<div class="meta-chip"><i class="fas fa-map-marker-alt"></i>'+escHtml(p.location)+'</div>'+
                '<div class="meta-chip"><i class="fas fa-tag"></i>'+escHtml(p.state)+'</div>'+
                '<div class="meta-chip"><i class="fas fa-box"></i>'+(p.stock||1)+' dispo</div>'+
                '<div class="meta-chip"><i class="fas fa-eye"></i>'+(p.views||0)+' vues</div>'+
            '</div>'+
            '<div class="detail-divider"></div>'+
            '<p class="detail-section-title">Description</p>'+
            '<p class="detail-desc">'+escHtml(p.desc||'')+'</p>'+
            '<div class="detail-divider"></div>'+
            '<p class="detail-section-title">Vendeur</p>'+
            '<div class="detail-seller-card" onclick="navigate(\'shop\',\''+p.shopId+'\')">'+
                '<div class="seller-ava" style="background:'+(p.shopColor||'#333')+'">'+escHtml(p.shopInitials||'V')+'</div>'+
                '<div class="seller-info">'+
                    '<div class="seller-name-row"><span class="seller-name">'+escHtml(p.shopName||'Vendeur')+'</span>'+(p.shopVerified?'<i class="fas fa-check-circle verified-icon"></i>':'')+'</div>'+
                    '<p class="seller-location"><i class="fas fa-map-marker-alt" style="color:var(--red);font-size:10px;margin-right:3px"></i>'+escHtml(p.location)+'</p>'+
                    '<p class="seller-products">'+(p.contacts||0)+' contacts WhatsApp reçus</p>'+
                '</div>'+
                '<i class="fas fa-chevron-right seller-arrow"></i>'+
            '</div>'+
        '</div>'+
        '<div class="cta-row">'+
            '<button class="btn-whatsapp" onclick="contactVendor(\''+escHtml(p.whatsapp)+'\',\''+escHtml(p.name.replace(/'/g,"\\'"))+'\',\''+p.id+'\')">'+
                '<i class="fab fa-whatsapp"></i> Commander sur WhatsApp'+
            '</button>'+
            '<button class="btn-fav-detail '+(fav?'active':'')+'" id="fav-detail-btn" onclick="handleFavDetail(\''+p.id+'\')">'+
                '<i class="fas fa-heart"></i>'+
            '</button>'+
        '</div>'+
        '</div>'
    );
}

window.contactVendor = function(phone, name, productId) {
    // Incrémenter contacts
    var all = loadProducts();
    var idx = all.findIndex(function(x){ return x.id===productId; });
    if (idx >= 0) { all[idx].contacts = (all[idx].contacts||0)+1; saveProducts(all); }
    openWhatsApp(phone, name);
};

/* ============================================================
   PAGE : BOUTIQUE
   ============================================================ */
function renderShop(shop) {
    if (!shop) { navigate('home'); return; }
    var shopProds = loadProducts().filter(function(p){ return p.shopId===shop.id && p.status==='active'; });
    setContent(
        '<div class="page-enter">'+
        (shop.banner ? '<div style="width:100%;height:140px;overflow:hidden"><img src="'+shop.banner+'" style="width:100%;height:100%;object-fit:cover" alt="bannière"></div>' : '')+
        '<div class="shop-profile-header">'+
            '<div class="shop-profile-avatar" style="background:'+shop.color+'">'+
                (shop.photo ? '<img src="'+shop.photo+'" style="width:100%;height:100%;object-fit:cover" alt="photo">' : escHtml(shop.initials))+
            '</div>'+
            '<h1 class="shop-profile-name">'+escHtml(shop.name)+'</h1>'+
            (shop.verified ? '<div class="shop-profile-verified"><i class="fas fa-check-circle"></i> Vendeur Vérifié</div>' : '')+
            '<p class="shop-profile-location"><i class="fas fa-map-marker-alt"></i> '+escHtml(shop.location)+'</p>'+
            '<div class="shop-profile-stats">'+
                '<div class="shop-pstat"><div class="shop-pstat-val">'+shop.products+'</div><div class="shop-pstat-label">Produits</div></div>'+
                '<div class="shop-pstat"><div class="shop-pstat-val">'+(shop.subscribers||0)+'</div><div class="shop-pstat-label">Abonnés</div></div>'+
                '<div class="shop-pstat"><div class="shop-pstat-val">'+(shop.rating||'–')+'</div><div class="shop-pstat-label">Note</div></div>'+
            '</div>'+
        '</div>'+
        '<div style="padding:16px;border-bottom:1px solid var(--border)">'+
            '<p style="font-size:14px;color:var(--txt2);line-height:1.6">'+escHtml(shop.desc||'')+'</p>'+
        '</div>'+
        '<div style="padding:12px 16px">'+
            '<button class="btn-whatsapp" onclick="openWhatsApp(\''+escHtml(shop.whatsapp)+'\',\'la boutique '+escHtml(shop.name)+'\')">'+
                '<i class="fab fa-whatsapp"></i> Contacter la boutique'+
            '</button>'+
        '</div>'+
        '<div class="section-header"><h2 class="section-title">Produits ('+shopProds.length+')</h2></div>'+
        (shopProds.length ? '<div class="product-grid">'+shopProds.map(renderProductCard).join('')+'</div>'
                          : renderEmpty('Aucun produit','Cette boutique n\'a pas encore publié de produit','📦'))+
        '</div>'
    );
}

/* ============================================================
   PAGE : CATÉGORIES
   ============================================================ */
function renderCategories() {
    addScrollArrows();
    var allProds  = loadProducts().filter(function(p){ return p.status==='active'; });
    var physical  = CATEGORIES.filter(function(c){ return !c.digital; });
    var digital   = CATEGORIES.filter(function(c){ return c.digital; });

    function catCard(c) {
        var count = allProds.filter(function(p){ return p.category===c.id; }).length;
        return '<div class="category-card-big" onclick="goToCat(\''+c.id+'\')" style="'+(c.digital?'border-color:rgba(106,27,154,.3);background:rgba(106,27,154,.06)':'')+'" >'+
            '<div class="cat-big-icon">'+c.icon+'</div>'+
            '<div class="cat-big-name">'+c.label+'</div>'+
            (c.digital ? '<div style="font-size:9px;color:#9C27B0;font-weight:800;text-transform:uppercase;letter-spacing:.5px;margin-top:2px">DIGITAL</div>' : '')+
            '<div style="font-size:10px;color:'+(count>0?'var(--green)':'var(--txt3)')+';font-weight:700;margin-top:2px">'+count+' produit'+(count>1?'s':'')+'</div>'+
        '</div>';
    }

    setContent(
        '<div class="page-enter">'+
        '<div class="section-header" style="padding-top:20px"><h2 class="section-title">Catégories Physiques</h2><span style="font-size:12px;color:var(--txt3)">'+physical.length+' catégories</span></div>'+
        '<div class="categories-grid">'+physical.map(catCard).join('')+'</div>'+
        '<div class="section-header" style="padding-top:8px">'+
            '<h2 class="section-title" style="display:flex;align-items:center;gap:8px">Produits Digitaux <span style="font-size:12px;background:linear-gradient(135deg,#4A148C,#6A1B9A);color:white;padding:2px 8px;border-radius:20px;font-weight:700">NOUVEAU</span></h2>'+
            '<span style="font-size:12px;color:var(--txt3)">'+digital.length+' catégories</span>'+
        '</div>'+
        '<div style="margin:0 12px 12px;background:rgba(106,27,154,.08);border:1px solid rgba(106,27,154,.2);border-radius:var(--radius-lg);padding:12px;font-size:13px;color:var(--txt2);line-height:1.5">'+
            '💿 Les produits <strong>digitaux</strong> sont des produits non physiques : logiciels, licences, cours en ligne, ebooks, musique, design, abonnements… Livraison par email ou lien de téléchargement.'+
        '</div>'+
        '<div class="categories-grid">'+digital.map(catCard).join('')+'</div>'+
        '</div>'
    );
}
window.goToCat = function(cat) { State.filterCat=cat; State.searchTab='products'; navigate('search'); };

/* ============================================================
   PAGE : AUTH — Connexion / Inscription
   ============================================================ */
function renderAuth() {
    var mode = State.authMode;
    if (mode === 'reset-request') { renderAuthResetRequest(); return; }
    if (mode === 'reset-verify')  { renderAuthResetVerify();  return; }
    var type = State.authType || 'client';

    var typeSelector = mode === 'register'
        ? '<div style="margin-bottom:20px">'+
            '<p style="font-size:13px;color:var(--txt3);text-align:center;margin-bottom:10px">Je veux…</p>'+
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'+
                '<div class="account-type-card '+(type==='client'?'selected':'')+'" onclick="selectAccountType(\'client\')">'+
                    '<div style="font-size:36px;margin-bottom:8px">👤</div>'+
                    '<p style="font-size:14px;font-weight:800">Client</p>'+
                    '<p style="font-size:11px;color:var(--txt3);margin-top:3px">Acheter des produits</p>'+
                '</div>'+
                '<div class="account-type-card '+(type==='merchant'?'selected':'')+'" onclick="selectAccountType(\'merchant\')">'+
                    '<div style="font-size:36px;margin-bottom:8px">🏪</div>'+
                    '<p style="font-size:14px;font-weight:800">Commerçant</p>'+
                    '<p style="font-size:11px;color:var(--txt3);margin-top:3px">Vendre des produits</p>'+
                '</div>'+
            '</div>'+
          '</div>'
        : '';

    var merchantFields = (mode === 'register' && type === 'merchant')
        ? formInput('Nom de la boutique *','fa-store','text','auth-shopname','ex: Elite Phone Guinée',true)+
          '<div class="form-group"><label class="form-label">Ville *</label><div class="select-wrap"><select id="auth-ville" class="form-select" required><option value="">Sélectionner</option>'+VILLES.map(function(v){ return '<option>'+v+'</option>'; }).join('')+'</select></div></div>'+
          '<div class="form-group"><label class="form-label">Description de la boutique</label><div class="form-input-wrap" style="align-items:flex-start;padding:12px 14px"><i class="fas fa-align-left" style="margin-top:2px"></i><textarea id="auth-desc" rows="2" placeholder="Décrivez votre boutique…" style="resize:none;width:100%;height:auto;padding:0"></textarea></div></div>'
        : '';

    setContent(
        '<div class="auth-page page-enter">'+
        '<div class="auth-logo"><div class="flag">🇬🇳</div><h1><span>Sayon</span><span>Market</span></h1><p>Le marché digital de Guinée</p></div>'+
        '<div class="auth-tabs">'+
            '<button class="auth-tab '+(mode==='login'?'active':'')+'" onclick="setAuthMode(\'login\')">Se connecter</button>'+
            '<button class="auth-tab '+(mode==='register'?'active':'')+'" onclick="setAuthMode(\'register\')">S\'inscrire</button>'+
        '</div>'+
        typeSelector+
        '<form class="auth-form" id="auth-form" onsubmit="handleAuth(event)">'+
        (mode==='register' ? formInput('Nom complet *','fa-user','text','auth-name','Votre nom complet',true) : '')+
        (mode==='register' ? formInput('Numéro WhatsApp *','fa-whatsapp','tel','auth-phone','+224 6XX XX XX XX',true) : '')+
        merchantFields+
        formInput('Adresse email *','fa-envelope','email','auth-email','exemple@email.com',true)+
        formInput('Mot de passe *','fa-lock','password','auth-password','••••••••',true)+
        (mode==='login' ? '<div style="text-align:right;margin:-4px 0 6px"><button type="button" onclick="setAuthMode(\'reset-request\')" style="font-size:12px;color:var(--txt3);background:none;border:none;cursor:pointer;text-decoration:underline">Mot de passe oublié ?</button></div>' : '')+
        '<button type="submit" class="btn-primary" id="auth-btn" style="background:'+(type==='merchant'?'linear-gradient(135deg,var(--red),var(--red-dark))':'linear-gradient(135deg,var(--green),var(--green-dark))')+'">'+
            '<i class="fas '+(mode==='login'?'fa-sign-in-alt':type==='merchant'?'fa-store':'fa-user-plus')+'"></i> '+
            (mode==='login' ? 'Se connecter' : type==='merchant' ? 'Ouvrir ma boutique' : 'Créer mon compte')+
        '</button>'+
        '</form>'+
        '<p style="text-align:center;font-size:13px;color:var(--txt3);margin-top:20px">'+
            (mode==='login'
                ? 'Pas encore de compte ? <button onclick="setAuthMode(\'register\')" style="color:var(--green);font-weight:700;background:none;border:none;cursor:pointer">S\'inscrire</button>'
                : 'Déjà inscrit ? <button onclick="setAuthMode(\'login\')" style="color:var(--green);font-weight:700;background:none;border:none;cursor:pointer">Se connecter</button>')+
        '</p>'+
        '</div>'
    );
}

window.setAuthMode = function(m) { State.authMode=m; renderAuth(); };
window.selectAccountType = function(t) { State.authType=t; renderAuth(); };

window.handleAuth = function(e) {
    e.preventDefault();
    var btn = $('auth-btn');
    if (btn) { btn.disabled=true; btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Patientez…'; }
    try {
        if (State.authMode === 'login') {
            var email    = $('auth-email').value.trim();
            var password = $('auth-password').value;
            var user     = doLogin(email, password);
            toast('Bienvenue '+user.name+' ! 🎉', 'success');
            updateNavForUser();
            if (user.isAdmin) { navigate('admin'); }
            else if (user.accountType === 'merchant') { checkSubscription(); navigate('dashboard'); }
            else { navigate('home'); }
        } else {
            var name   = $('auth-name').value.trim();
            var phone  = $('auth-phone').value.trim();
            var email2 = $('auth-email').value.trim();
            var pass2  = $('auth-password').value;
            var type   = State.authType || 'client';
            var extra  = {};
            if (type === 'merchant') {
                var sname = $('auth-shopname') ? $('auth-shopname').value.trim() : name;
                var ville = $('auth-ville')    ? $('auth-ville').value           : 'Conakry';
                var desc  = $('auth-desc')     ? $('auth-desc').value.trim()     : '';
                if (!sname) { throw new Error('Le nom de la boutique est obligatoire.'); }
                if (!ville) { throw new Error('Sélectionnez votre ville.'); }
                extra = { shopName:sname, phone:phone, location:ville, desc:desc };
            } else {
                extra = { phone:phone };
            }
            if (!name || !email2 || !pass2) { throw new Error('Remplissez tous les champs obligatoires.'); }
            if (pass2.length < 6) { throw new Error('Mot de passe trop court (minimum 6 caractères).'); }
            var user2 = doRegister(name, email2, pass2, type, extra);
            toast('Compte créé avec succès ! Bienvenue '+user2.name+' 🇬🇳', 'success');
            updateNavForUser();
            if (type === 'merchant') { checkSubscription(); navigate('dashboard'); }
            else { navigate('home'); }
        }
    } catch(err) {
        toast(err.message || 'Erreur, réessayez.', 'error');
        if (btn) { btn.disabled=false; btn.innerHTML='<i class="fas '+(State.authMode==='login'?'fa-sign-in-alt':'fa-user-plus')+'"></i> '+(State.authMode==='login'?'Se connecter':'Créer mon compte'); }
    }
};

/* ============================================================
   PAGE : DASHBOARD COMMERÇANT
   ============================================================ */
function renderDashboard() {
    if (!State.user) { navigate('auth'); return; }
    if (!isMerchant()) { toast('Espace réservé aux commerçants','error'); navigate('home'); return; }
    var myProds      = getVendorProducts();
    var totalViews   = myProds.reduce(function(s,p){ return s+(p.views||0); }, 0);
    var totalContacts= myProds.reduce(function(s,p){ return s+(p.contacts||0); }, 0);
    var name = State.user.shopName || State.user.name;

    setContent(
        '<div class="page-enter">'+
        '<div class="dashboard-header">'+
            '<div class="dash-avatar" style="overflow:hidden;padding:0">'+
                (State.user.photo
                    ? '<img src="'+State.user.photo+'" style="width:100%;height:100%;object-fit:cover" alt="photo">'
                    : '<span style="font-size:26px;font-weight:900">'+getInitials(name)+'</span>')+
            '</div>'+
            '<div class="dash-info">'+
                '<h2>'+escHtml(name)+'</h2>'+
                '<p>'+escHtml(State.user.email||'')+'</p>'+
                '<div class="verified-badge-row">'+
                    (State.user.verified ? '<i class="fas fa-check-circle"></i> Vendeur Vérifié' : '<i class="fas fa-store"></i> Commerçant SayonMarket')+
                '</div>'+
            '</div>'+
        '</div>'+
        '<div class="dash-stats-grid">'+
            '<div class="dash-stat-card"><div class="dash-stat-val">'+myProds.length+'</div><div class="dash-stat-label">Produits</div></div>'+
            '<div class="dash-stat-card"><div class="dash-stat-val">'+totalViews+'</div><div class="dash-stat-label">Vues</div></div>'+
            '<div class="dash-stat-card"><div class="dash-stat-val">'+totalContacts+'</div><div class="dash-stat-label">Contacts</div></div>'+
        '</div>'+
        '<div class="dash-menu">'+
        [
            ['green','fa-box','Mes Produits',myProds.length+' produit'+(myProds.length!==1?'s':'')+" publié"+(myProds.length!==1?'s':''),"navigate('my-products')"],
            ['red','fa-plus-circle','Ajouter un produit','Publier un nouveau produit',"navigate('add-product')"],
            ['wa','fa-whatsapp','Messages WhatsApp',totalContacts+' contact'+(totalContacts!==1?'s':'')+" reçu"+(totalContacts!==1?'s':''),"navigate('messages')"],
            ['yellow','fa-chart-bar','Statistiques',totalViews+' vue'+(totalViews!==1?'s':'')+" au total","navigate('stats')"],
            ['txt2','fa-cog','Paramètres boutique','Gérer mon profil vendeur',"navigate('settings')"],
            ['red','fa-sign-out-alt','Se déconnecter','Fermer la session','handleLogout()'],
        ].map(function(item){
            var fabPrefix = item[1]==='fa-whatsapp' ? 'fab' : 'fas';
            var bg = {green:'rgba(0,154,68,.15)',red:'rgba(206,17,38,.15)',wa:'rgba(37,211,102,.15)',yellow:'rgba(252,209,22,.15)',txt2:'rgba(255,255,255,.08)'};
            var fc = {green:'var(--green)',red:'var(--red)',wa:'var(--wa)',yellow:'var(--yellow)',txt2:'var(--txt2)'};
            return '<div class="dash-menu-item" onclick="'+item[4]+'">'+
                '<div class="dash-menu-icon" style="background:'+(bg[item[0]]||bg.txt2)+';color:'+(fc[item[0]]||fc.txt2)+'"><i class="'+fabPrefix+' '+item[1]+'"></i></div>'+
                '<div class="dash-menu-text"><p class="dash-menu-title">'+item[2]+'</p><p class="dash-menu-sub">'+item[3]+'</p></div>'+
                '<i class="fas fa-chevron-right dash-menu-arrow"></i>'+
            '</div>';
        }).join('')+
        '</div></div>'
    );
}

window.handleLogout = function() {
    if (confirm('Voulez-vous vraiment vous déconnecter ?')) doLogout();
};

/* ============================================================
   PAGE : AJOUTER PRODUIT (commerçants seulement)
   ============================================================ */
function renderAddProduct() {
    addScrollArrows();
    if (!State.user) { toast('Connectez-vous d\'abord','info'); navigate('auth'); return; }
    if (!isMerchant()) {
        setContent(
            '<div class="page-enter" style="padding:32px 20px;text-align:center">'+
            '<div style="font-size:72px;margin-bottom:16px">🔒</div>'+
            '<h2 style="font-size:22px;font-weight:900;margin-bottom:10px">Compte Commerçant Requis</h2>'+
            '<p style="color:var(--txt3);line-height:1.6;margin-bottom:24px">Seuls les commerçants peuvent publier des produits sur SayonMarket.<br><br>Vous avez actuellement un compte <strong>Client</strong>.</p>'+
            '<button class="btn-primary" style="max-width:280px;background:linear-gradient(135deg,var(--red),var(--red-dark))" onclick="setAuthType(\'merchant\');navigate(\'auth\')">'+
                '<i class="fas fa-store"></i> Créer un compte Commerçant'+
            '</button>'+
            '<div style="margin-top:12px"><button class="btn-secondary" style="max-width:280px" onclick="navigate(\'home\')"><i class="fas fa-home"></i> Retour à l\'accueil</button></div>'+
            '</div>'
        );
        return;
    }
    State.selectedImages = [];
    var catOptions = '<optgroup label="— Produits Physiques —">'+
        CATEGORIES.filter(function(c){ return !c.digital; }).map(function(c){ return '<option value="'+c.id+'">'+c.icon+' '+c.label+'</option>'; }).join('')+
        '</optgroup><optgroup label="— Produits Digitaux (non physiques) —">'+
        CATEGORIES.filter(function(c){ return c.digital; }).map(function(c){ return '<option value="'+c.id+'">'+c.icon+' '+c.label+'</option>'; }).join('')+
        '</optgroup>';
    var etatOptions = ETATS.map(function(e){ return '<option value="'+e+'">'+e+'</option>'; }).join('');
    var villeOptions= VILLES.map(function(v){ return '<option value="'+v+'"'+(State.user.location===v?' selected':'')+'>'+v+'</option>'; }).join('');

    setContent(
        '<div class="add-product-page page-enter">'+
        // UPLOAD PHOTO
        '<div style="margin-bottom:16px">'+
            '<p class="form-label" style="margin-bottom:8px">📸 Photos du produit</p>'+
            '<div class="image-upload-area" id="upload-zone" onclick="document.getElementById(\'img-input\').click()">'+
                '<div class="upload-icon">📸</div>'+
                '<p class="upload-text">Appuyez pour ajouter des photos</p>'+
                '<p class="upload-sub">Jusqu\'à 5 photos · La 1ère sera la photo principale</p>'+
                '<div class="image-preview-grid" id="img-previews"></div>'+
            '</div>'+
            '<input type="file" id="img-input" accept="image/*" multiple style="display:none" onchange="handleImgSelect(event)">'+
        '</div>'+
        // FORMULAIRE
        '<div class="auth-form" style="margin-top:0">'+
        formInput('Nom du produit *','fa-tag','text','prd-name','ex: iPhone 13 Pro Max',true)+
        formInput('Prix (GNF) *','fa-coins','number','prd-price','ex: 7500000',true)+
        '<div class="form-group"><label class="form-label">Catégorie *</label><div class="select-wrap"><select id="prd-cat" class="form-select" required><option value="">Sélectionner une catégorie</option>'+catOptions+'</select></div></div>'+
        '<div class="form-group"><label class="form-label">État du produit *</label><div class="select-wrap"><select id="prd-state" class="form-select" required><option value="">Sélectionner l\'état</option>'+etatOptions+'</select></div></div>'+
        '<div class="form-group"><label class="form-label">Ville *</label><div class="select-wrap"><select id="prd-ville" class="form-select" required><option value="">Sélectionner la ville</option>'+villeOptions+'</select></div></div>'+
        formInput('Stock disponible','fa-boxes','number','prd-stock','Quantité disponible',false,'1')+
        '<div class="form-group"><label class="form-label">Numéro WhatsApp *</label><div class="form-input-wrap"><i class="fab fa-whatsapp"></i><input type="tel" id="prd-wa" placeholder="+224 6XX XX XX XX" required value="'+escHtml(State.user.phone||'')+'"></div></div>'+
        '<div class="form-group"><label class="form-label">Description du produit *</label><div class="form-input-wrap" style="align-items:flex-start;padding:12px 14px"><i class="fas fa-align-left" style="margin-top:2px"></i><textarea id="prd-desc" rows="5" placeholder="Décrivez votre produit en détail (état, caractéristiques, accessoires inclus…)" required style="resize:none;width:100%;height:auto;padding:0"></textarea></div></div>'+
        '<button class="btn-primary" style="background:linear-gradient(135deg,var(--red),var(--yellow))" onclick="submitProduct()">'+
            '<i class="fas fa-paper-plane"></i> Publier le produit'+
        '</button>'+
        '</div></div>'
    );
}

window.handleImgSelect = function(e) {
    var files = Array.from(e.target.files).slice(0,5);
    State.selectedImages = files;
    var previews = $('img-previews');
    if (!previews) return;
    previews.innerHTML = '';
    files.forEach(function(f,i){
        var reader = new FileReader();
        reader.onload = function(ev){
            var div = document.createElement('div');
            div.className = 'preview-thumb';
            div.innerHTML = '<img src="'+ev.target.result+'" alt="preview"><div class="preview-remove" onclick="removeImg('+i+')"><i class="fas fa-times"></i></div>';
            previews.appendChild(div);
        };
        reader.readAsDataURL(f);
    });
};
window.removeImg = function(i) {
    State.selectedImages.splice(i,1);
    var fakeEvt = { target: { files: State.selectedImages } };
    window.handleImgSelect(fakeEvt);
};

window.submitProduct = function() {
    var name  = $('prd-name')  ? $('prd-name').value.trim()  : '';
    var price = $('prd-price') ? $('prd-price').value         : '';
    var cat   = $('prd-cat')   ? $('prd-cat').value           : '';
    var state = $('prd-state') ? $('prd-state').value         : '';
    var ville = $('prd-ville') ? $('prd-ville').value         : '';
    var wa    = $('prd-wa')    ? $('prd-wa').value.trim()     : '';
    var desc  = $('prd-desc')  ? $('prd-desc').value.trim()   : '';
    var stock = $('prd-stock') ? ($('prd-stock').value||1)    : 1;

    if (!name)  { toast('Entrez le nom du produit','error'); return; }
    if (!price) { toast('Entrez le prix','error'); return; }
    if (!cat)   { toast('Sélectionnez une catégorie','error'); return; }
    if (!state) { toast('Sélectionnez l\'état du produit','error'); return; }
    if (!ville) { toast('Sélectionnez la ville','error'); return; }
    if (!wa)    { toast('Entrez votre numéro WhatsApp','error'); return; }
    if (!desc)  { toast('Entrez une description','error'); return; }

    var btn = document.querySelector('#main-content .btn-primary');
    if (btn) { btn.disabled=true; btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Publication en cours…'; }

    // Lire la 1ère image en base64 si disponible
    if (State.selectedImages.length > 0) {
        var reader = new FileReader();
        reader.onload = function(ev) {
            publishProduct({ name:name, price:price, category:cat, state:state, location:ville, whatsapp:wa, desc:desc, stock:stock, imageData: ev.target.result }, btn);
        };
        reader.readAsDataURL(State.selectedImages[0]);
    } else {
        publishProduct({ name:name, price:price, category:cat, state:state, location:ville, whatsapp:wa, desc:desc, stock:stock, imageData:null }, btn);
    }
};

function publishProduct(data, btn) {
    try {
        addProduct(data);
        toast('Produit publié avec succès ! 🎉', 'success');
        navigate('my-products');
    } catch(err) {
        toast('Erreur : '+err.message, 'error');
        if (btn) { btn.disabled=false; btn.innerHTML='<i class="fas fa-paper-plane"></i> Publier le produit'; }
    }
}

/* ============================================================
   PAGE : MES PRODUITS (commerçants)
   ============================================================ */
function renderMyProducts() {
    if (!isMerchant()) { navigate('home'); return; }
    var all     = getVendorProducts();
    var tab     = State.myProductsTab;
    var active  = all.filter(function(p){ return (p.status||'active')==='active'; });
    var shown   = tab==='all' ? all : active;

    var list = shown.length ? shown.map(function(p){
        var imgEl = p.imageData
            ? '<img src="'+p.imageData+'" style="width:100%;height:100%;object-fit:cover">'
            : '<span style="font-size:28px">'+(p.emoji||getCatEmoji(p.category))+'</span>';
        return '<div class="my-product-item" onclick="navigate(\'product\',\''+p.id+'\')">'+
            '<div class="my-product-thumb" style="background:'+(p.gradient||getGradient())+'">'+imgEl+'</div>'+
            '<div class="my-product-info">'+
                '<p class="my-product-name">'+escHtml(p.name)+'</p>'+
                '<p class="my-product-price">'+formatPrice(p.price)+'</p>'+
                '<div class="my-product-stats">'+
                    '<span class="my-stat"><i class="fas fa-eye"></i> '+(p.views||0)+'</span>'+
                    '<span class="my-stat"><i class="fab fa-whatsapp"></i> '+(p.contacts||0)+'</span>'+
                    '<span class="my-stat"><i class="fas fa-map-marker-alt"></i> '+escHtml(p.location)+'</span>'+
                '</div>'+
            '</div>'+
            '<div class="my-product-actions">'+
                '<span class="status-chip status-active">Actif</span>'+
                '<button onclick="event.stopPropagation();confirmDel(\''+p.id+'\')" style="color:var(--red);font-size:12px;padding:4px 8px;background:rgba(206,17,38,.1);border-radius:6px;font-weight:600;border:none;cursor:pointer;margin-top:6px"><i class="fas fa-trash"></i> Supprimer</button>'+
            '</div>'+
        '</div>';
    }).join('') : renderEmpty('Aucun produit publié','Publiez votre premier produit pour le voir ici','📦','Publier un produit',"navigate('add-product')");

    setContent(
        '<div class="page-enter">'+
        '<div style="padding:12px 16px;display:flex;gap:10px">'+
            '<button class="btn-primary" style="flex:1" onclick="navigate(\'add-product\')"><i class="fas fa-plus"></i> Nouveau produit</button>'+
        '</div>'+
        '<div class="my-products-tabs">'+
            '<button class="mp-tab '+(tab==='active'?'active':'')+'" onclick="setMpTab(\'active\')">Actifs ('+active.length+')</button>'+
            '<button class="mp-tab '+(tab==='all'?'active':'')+'" onclick="setMpTab(\'all\')">Tous ('+all.length+')</button>'+
        '</div>'+
        '<div id="mp-list">'+list+'</div>'+
        '</div>'
    );
}
window.setMpTab   = function(t) { State.myProductsTab=t; renderMyProducts(); };
window.confirmDel = function(id) {
    if (confirm('Supprimer ce produit définitivement ?')) {
        deleteProduct(id);
        toast('Produit supprimé','info');
        renderMyProducts();
    }
};

/* ============================================================
   PAGE : FAVORIS
   ============================================================ */
function renderFavorites() {
    var all  = loadProducts();
    var favs = all.filter(function(p){ return isFav(p.id); });
    setContent(
        '<div class="page-enter">'+
        '<div class="section-header" style="padding-top:20px">'+
            '<h2 class="section-title">Mes Favoris ❤️</h2>'+
            '<span style="font-size:13px;color:var(--txt3)">'+favs.length+' produit'+(favs.length!==1?'s':'')+'</span>'+
        '</div>'+
        (favs.length ? '<div class="product-grid">'+favs.map(renderProductCard).join('')+'</div>'
                     : renderEmpty('Aucun favori','Parcourez les produits et ajoutez-les à vos favoris en appuyant sur ❤️','❤️','Explorer les produits',"navigate('search')"))+
        '</div>'
    );
}

/* ============================================================
   PAGE : PROFIL
   ============================================================ */
function renderProfile() {
    if (!State.user) {
        setContent(
            '<div class="page-enter" style="padding:32px 20px;text-align:center">'+
            '<div style="font-size:72px;margin-bottom:16px">👤</div>'+
            '<h2 style="font-size:22px;font-weight:900;margin-bottom:10px">Bonjour !</h2>'+
            '<p style="color:var(--txt3);line-height:1.6;margin-bottom:28px">Connectez-vous ou créez un compte pour profiter de toutes les fonctionnalités de SayonMarket 🇬🇳</p>'+
            '<div style="display:flex;flex-direction:column;gap:12px;max-width:320px;margin:0 auto">'+
                '<button class="btn-primary" onclick="setAuthMode(\'login\');navigate(\'auth\')"><i class="fas fa-sign-in-alt"></i> Se connecter</button>'+
                '<button class="btn-primary" style="background:linear-gradient(135deg,var(--green),var(--green-dark))" onclick="setAuthMode(\'register\');setAuthType(\'client\');navigate(\'auth\')"><i class="fas fa-user"></i> Créer un compte Client</button>'+
                '<button class="btn-primary" style="background:linear-gradient(135deg,var(--red),var(--red-dark))" onclick="setAuthMode(\'register\');setAuthType(\'merchant\');navigate(\'auth\')"><i class="fas fa-store"></i> Ouvrir une Boutique</button>'+
            '</div>'+
            '</div>'
        );
        return;
    }
    // Panneau Admin
    if (isAdmin()) {
        setContent(
            '<div class="page-enter">'+
            '<div class="profile-header" style="background:linear-gradient(135deg,#200010,var(--bg) 70%)">'+
                '<div class="profile-photo-wrap">'+
                    '<div class="profile-avatar" style="background:linear-gradient(135deg,var(--red),var(--red-dark));border-color:var(--red);font-size:28px">👑</div>'+
                '</div>'+
                '<h2 class="profile-name">'+escHtml(State.user.name)+'</h2>'+
                '<p class="profile-email">'+escHtml(State.user.email||'')+'</p>'+
                '<div style="display:inline-flex;align-items:center;gap:5px;background:rgba(206,17,38,.2);color:var(--red);font-size:12px;font-weight:700;padding:4px 12px;border-radius:20px;margin-bottom:16px;border:1px solid rgba(206,17,38,.3)">'+
                    '<i class="fas fa-shield-alt"></i> Administrateur'+
                '</div>'+
            '</div>'+
            '<div class="profile-menu">'+
            [
                ['fa-shield-alt','var(--red)','rgba(206,17,38,.15)','Panneau Admin',"navigate('admin')"],
                ['fa-home','var(--green)','rgba(0,154,68,.15)','Accueil SayonMarket',"navigate('home')"],
                ['fa-sign-out-alt','var(--red)','rgba(206,17,38,.1)','Se déconnecter','handleLogout()'],
            ].map(function(item){
                return '<div class="profile-menu-item" onclick="'+item[4]+'">'+
                    '<div class="pmenu-icon" style="color:'+item[1]+';background:'+item[2]+'"><i class="fas '+item[0]+'"></i></div>'+
                    '<span class="pmenu-label" '+(item[0]==='fa-sign-out-alt'?'style="color:var(--red)"':'')+'>'+item[3]+'</span>'+
                    '<i class="fas fa-chevron-right pmenu-arrow"></i>'+
                '</div>';
            }).join('')+
            '</div></div>'
        );
        return;
    }
    var name  = isMerchant() ? (State.user.shopName||State.user.name) : State.user.name;
    var badge = isMerchant()
        ? '<div style="display:inline-flex;align-items:center;gap:5px;background:rgba(206,17,38,.15);color:var(--red);font-size:12px;font-weight:700;padding:4px 12px;border-radius:20px;margin-bottom:16px"><i class="fas fa-store"></i> Compte Commerçant</div>'
        : '<div style="display:inline-flex;align-items:center;gap:5px;background:rgba(0,154,68,.15);color:var(--green);font-size:12px;font-weight:700;padding:4px 12px;border-radius:20px;margin-bottom:16px"><i class="fas fa-user"></i> Compte Client</div>';

    var menuItems = isMerchant()
        ? [
            ['fa-store','var(--green)','rgba(0,154,68,.15)','Mon Espace Commerçant',"navigate('dashboard')"],
            ['fa-box','var(--yellow)','rgba(252,209,22,.15)','Mes Produits',"navigate('my-products')"],
            ['fa-plus-circle','var(--red)','rgba(206,17,38,.15)','Publier un Produit',"navigate('add-product')"],
            ['fa-heart','var(--red)','rgba(206,17,38,.1)','Mes Favoris',"navigate('favorites')"],
            ['fa-cog','var(--txt2)','rgba(255,255,255,.08)','Paramètres',"navigate('settings')"],
            ['fa-sign-out-alt','var(--red)','rgba(206,17,38,.1)','Se déconnecter','handleLogout()'],
          ]
        : [
            ['fa-heart','var(--red)','rgba(206,17,38,.1)','Mes Favoris',"navigate('favorites')"],
            ['fa-search','var(--green)','rgba(0,154,68,.15)','Rechercher des produits',"navigate('search')"],
            ['fa-store','var(--yellow)','rgba(252,209,22,.15)','Voir les boutiques',"navigate('shops')"],
            ['fa-sign-out-alt','var(--red)','rgba(206,17,38,.1)','Se déconnecter','handleLogout()'],
          ];

    setContent(
        '<div class="page-enter">'+
        '<input type="file" id="profile-photo-input" accept="image/*" style="display:none" onchange="handleProfilePhoto(event)">'+
        '<div class="profile-header">'+
            '<div class="profile-photo-wrap" onclick="triggerPhotoUpload()" style="cursor:pointer">'+
                (State.user.photo
                    ? '<div style="width:80px;height:80px;border-radius:50%;overflow:hidden;margin:0 auto;border:3px solid var(--yellow)"><img src="'+State.user.photo+'" style="width:100%;height:100%;object-fit:cover" alt="photo"></div>'
                    : '<div class="profile-avatar" style="background:'+(isMerchant()?'var(--red)':'var(--green)')+'">'+getInitials(name)+'</div>')+
                '<div class="profile-photo-btn"><i class="fas fa-camera"></i></div>'+
            '</div>'+
            '<h2 class="profile-name">'+escHtml(name)+'</h2>'+
            '<p class="profile-email">'+escHtml(State.user.email||'')+'</p>'+
            badge+
        '</div>'+
        '<div class="profile-menu">'+
        menuItems.map(function(item){
            return '<div class="profile-menu-item" onclick="'+item[4]+'">'+
                '<div class="pmenu-icon" style="color:'+item[1]+';background:'+item[2]+'"><i class="fas '+item[0]+'"></i></div>'+
                '<span class="pmenu-label" '+(item[0]==='fa-sign-out-alt'?'style="color:var(--red)"':'')+'>'+item[3]+'</span>'+
                '<i class="fas fa-chevron-right pmenu-arrow"></i>'+
            '</div>';
        }).join('')+
        '</div></div>'
    );
}

/* ============================================================
   PAGE : MESSAGES
   ============================================================ */
function renderMessages() {
    setContent(
        '<div class="page-enter messages-page">'+
        '<div style="padding:12px 16px;border-bottom:1px solid var(--border)">'+
            '<div class="search-input-wrap"><i class="fas fa-search"></i><input type="search" placeholder="Rechercher une conversation…"></div>'+
        '</div>'+
        '<div class="empty-state" style="padding:48px 24px">'+
            '<div class="empty-icon">💬</div>'+
            '<h3 class="empty-title">Vos messages WhatsApp</h3>'+
            '<p class="empty-sub">Les conversations avec les vendeurs se font directement sur WhatsApp. Tapez sur "Commander sur WhatsApp" dans un produit pour démarrer.</p>'+
            '<button class="btn-whatsapp" style="display:inline-flex;width:auto;padding:12px 24px" onclick="window.open(\'https://wa.me/\',\'_blank\')"><i class="fab fa-whatsapp"></i> Ouvrir WhatsApp</button>'+
        '</div>'+
        '</div>'
    );
}

/* ============================================================
   PAGE : TOUTES LES BOUTIQUES
   ============================================================ */
function renderShops() {
    var shops = loadShops();
    setContent(
        '<div class="page-enter">'+
        '<div class="section-header" style="padding-top:20px">'+
            '<h2 class="section-title">Toutes les Boutiques</h2>'+
            '<span style="font-size:13px;color:var(--txt3)">'+shops.length+' boutique'+(shops.length!==1?'s':'')+'</span>'+
        '</div>'+
        (shops.length
            ? '<div class="shop-list" style="padding:0 12px 12px">'+shops.map(renderShopCard).join('')+'</div>'
            : renderEmpty('Aucune boutique','Soyez le premier commerçant à rejoindre SayonMarket !','🏪','Ouvrir ma boutique',"setAuthMode('register');setAuthType('merchant');navigate('auth')"))+
        '</div>'
    );
}

/* ============================================================
   PAGE : STATISTIQUES
   ============================================================ */
function renderStats() {
    if (!isMerchant()) { navigate('home'); return; }
    var myProds     = getVendorProducts();
    var totalViews  = myProds.reduce(function(s,p){ return s+(p.views||0); }, 0);
    var totalContacts=myProds.reduce(function(s,p){ return s+(p.contacts||0); }, 0);
    var topProds    = myProds.slice().sort(function(a,b){ return (b.views||0)-(a.views||0); }).slice(0,5);

    setContent(
        '<div class="page-enter" style="padding:16px">'+
        '<div style="background:var(--card);border-radius:var(--radius-xl);padding:20px;margin-bottom:16px;border:1px solid var(--border)">'+
            '<h2 style="font-size:16px;font-weight:800;margin-bottom:16px;color:var(--txt2)">📊 Performance globale</h2>'+
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">'+
            [
                ['var(--yellow)',totalViews,'Vues totales'],
                ['var(--wa)',totalContacts,'Contacts WhatsApp'],
                ['var(--green)',myProds.length,'Produits actifs'],
                ['var(--red)',(totalViews>0?Math.round(totalContacts/totalViews*100):0)+'%','Taux de conversion'],
            ].map(function(s){
                return '<div style="text-align:center;background:var(--bg);border-radius:var(--radius-lg);padding:16px">'+
                    '<div style="font-size:28px;font-weight:900;color:'+s[0]+'">'+s[1]+'</div>'+
                    '<div style="font-size:11px;color:var(--txt3);margin-top:4px">'+s[2]+'</div>'+
                '</div>';
            }).join('')+
            '</div>'+
        '</div>'+
        (topProds.length ?
        '<div style="background:var(--card);border-radius:var(--radius-xl);padding:20px;border:1px solid var(--border)">'+
            '<h2 style="font-size:16px;font-weight:800;margin-bottom:12px;color:var(--txt2)">🏆 Top produits</h2>'+
            topProds.map(function(p,i){
                var imgEl = p.imageData
                    ? '<img src="'+p.imageData+'" style="width:42px;height:42px;border-radius:10px;object-fit:cover;flex-shrink:0">'
                    : '<div style="background:'+(p.gradient||getGradient())+';width:42px;height:42px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">'+(p.emoji||getCatEmoji(p.category))+'</div>';
                return '<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border)">'+
                    '<div style="font-size:20px;width:28px;text-align:center;color:var(--yellow);font-weight:900">'+(i+1)+'</div>'+
                    imgEl+
                    '<div style="flex:1;min-width:0">'+
                        '<p style="font-weight:700;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+escHtml(p.name)+'</p>'+
                        '<p style="font-size:12px;color:var(--txt3)">'+(p.views||0)+' vues · '+(p.contacts||0)+' contacts</p>'+
                    '</div>'+
                '</div>';
            }).join('')+
        '</div>'
        : renderEmpty('Aucun produit','Publiez des produits pour voir vos statistiques','📊'))+
        '</div>'
    );
}

/* ============================================================
   PAGE : PARAMÈTRES
   ============================================================ */
function renderSettings() {
    if (!State.user) { navigate('auth'); return; }
    var villeOptions = VILLES.map(function(v){ return '<option'+(State.user.location===v?' selected':'')+'>'+v+'</option>'; }).join('');
    setContent(
        '<div class="page-enter" style="padding:16px">'+
        // Photo de profil
        '<div class="form-group" style="margin-bottom:20px;text-align:center">'+
            '<label class="form-label" style="display:block;margin-bottom:10px">📸 Photo de profil</label>'+
            '<div class="profile-photo-wrap" onclick="triggerPhotoUpload()" style="cursor:pointer;display:inline-block">'+
                (State.user.photo
                    ? '<div style="width:72px;height:72px;border-radius:50%;overflow:hidden;border:3px solid var(--green)"><img src="'+State.user.photo+'" style="width:100%;height:100%;object-fit:cover" alt="photo"></div>'
                    : '<div style="width:72px;height:72px;border-radius:50%;background:'+(isMerchant()?'var(--red)':'var(--green)')+';display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;color:white">'+getInitials(State.user.shopName||State.user.name)+'</div>')+
                '<div class="profile-photo-btn"><i class="fas fa-camera"></i></div>'+
            '</div>'+
            '<input type="file" id="profile-photo-input" accept="image/*" style="display:none" onchange="handleProfilePhoto(event)">'+
            '<p style="font-size:11px;color:var(--txt3);margin-top:8px">Appuyer pour changer la photo</p>'+
        '</div>'+
        // Bannière boutique (commerçants seulement)
        (isMerchant() ?
            '<div class="form-group" style="margin-bottom:20px">'+
                '<label class="form-label">🖼️ Bannière de boutique</label>'+
                '<div class="shop-banner-upload-wrap" onclick="triggerBannerUpload()" style="margin-top:6px">'+
                    (State.user.shopBanner
                        ? '<img src="'+State.user.shopBanner+'" class="shop-banner" alt="bannière">'
                        : '<div class="shop-banner-placeholder"><i class="fas fa-image"></i><span>Ajouter une bannière de boutique</span></div>')+
                    '<div class="shop-banner-overlay"><i class="fas fa-camera"></i> Changer la bannière</div>'+
                '</div>'+
                '<input type="file" id="banner-input" accept="image/*" style="display:none" onchange="handleBannerUpload(event)">'+
            '</div>'
        : '')+
        '<div class="auth-form">'+
        formInput('Votre nom','fa-user','text','set-name','Votre nom',false,State.user.name)+
        formInput('WhatsApp','fa-whatsapp','tel','set-wa','+224 6XX XX XX XX',false,State.user.phone)+
        (isMerchant() ? formInput('Nom de la boutique','fa-store','text','set-shop','Nom boutique',false,State.user.shopName) : '')+
        (isMerchant() ? '<div class="form-group"><label class="form-label">Ville</label><div class="select-wrap"><select class="form-select">'+villeOptions+'</select></div></div>' : '')+
        '<button class="btn-primary" onclick="toast(\'Profil mis à jour !\',\'success\')"><i class="fas fa-save"></i> Sauvegarder</button>'+
        '</div>'+
        (isMerchant() ?
        '<div style="margin-top:20px;background:linear-gradient(135deg,rgba(252,209,22,.1),rgba(252,209,22,.05));border:1px solid rgba(252,209,22,.3);border-radius:var(--radius-xl);padding:16px">'+
            '<h3 style="font-size:14px;font-weight:800;color:var(--yellow);margin-bottom:8px">⭐ Devenir Vendeur Vérifié</h3>'+
            '<p style="font-size:13px;color:var(--txt2);line-height:1.5;margin-bottom:12px">Obtenez le badge <strong>Vendeur Vérifié ✓</strong> et augmentez votre visibilité.</p>'+
            '<button class="btn-primary" style="background:linear-gradient(135deg,var(--yellow),var(--yellow-dark));color:var(--txt-inv)" onclick="toast(\'Contactez-nous sur WhatsApp pour la vérification !\',\'info\',5000)"><i class="fas fa-star"></i> Demander la vérification</button>'+
        '</div>'
        : '')+
        '</div>'
    );
}

/* ============================================================
   PAGE : SUPPORT & CHAT IA
   ============================================================ */
function renderSupport() {
    if (!State.user) {
        setContent(
            '<div class="page-enter" style="padding:32px 20px;text-align:center">'+
            '<div style="font-size:64px;margin-bottom:16px">🤖</div>'+
            '<h2 style="font-size:20px;font-weight:900;margin-bottom:10px">Support & Assistant IA</h2>'+
            '<p style="color:var(--txt3);line-height:1.6;margin-bottom:24px">Connectez-vous pour accéder au support et poser vos questions.</p>'+
            '<button class="btn-primary" onclick="navigate(\'auth\')"><i class="fas fa-sign-in-alt"></i> Se connecter</button>'+
            '</div>'
        );
        return;
    }
    if (isAdmin()) { renderAdminChat(); return; }
    renderUserChat();
}

function renderUserChat() {
    var convs  = loadConversations();
    var myConv = convs.find(function(c){ return c.uid === State.user.uid; }) || { messages:[], unread:0 };

    var msgsHtml = myConv.messages.length
        ? myConv.messages.map(function(m){
            var isUser = m.from === 'user';
            var label  = m.from === 'bot' ? '🤖 SayonBot' : m.from === 'admin' ? '👑 Admin SayonMarket' : '';
            return '<div style="display:flex;flex-direction:column;align-items:'+(isUser?'flex-end':'flex-start')+'">'+
                (!isUser ? '<div style="font-size:10px;color:var(--txt3);font-weight:700;margin-bottom:3px;margin-left:4px">'+label+'</div>' : '')+
                '<div class="chat-bubble chat-'+m.from+'">'+escHtml(m.text)+
                    '<div style="font-size:9px;opacity:.5;margin-top:4px;text-align:right">'+formatTime(m.time)+'</div>'+
                '</div>'+
            '</div>';
        }).join('')
        : '<div style="text-align:center;padding:40px 20px">'+
            '<div style="font-size:52px;margin-bottom:12px">🤖</div>'+
            '<p style="font-size:14px;color:var(--txt3);line-height:1.6">Bonjour <strong>'+escHtml(State.user.name)+'</strong> !<br>Posez votre question, SayonBot ou un admin vous répondra.</p>'+
          '</div>';

    setContent(
        '<div class="page-enter chat-page">'+
        '<div class="chat-header">'+
            '<div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--red),var(--red-dark));display:flex;align-items:center;justify-content:center;font-size:22px">🤖</div>'+
            '<div>'+
                '<p style="font-size:15px;font-weight:800">SayonBot & Support</p>'+
                '<p style="font-size:11px;color:var(--green)">● En ligne</p>'+
            '</div>'+
        '</div>'+
        '<div class="chat-messages" id="chat-messages">'+msgsHtml+'</div>'+
        '<div class="chat-input-row">'+
            '<input class="chat-input" id="chat-input" type="text" placeholder="Posez votre question…" autocomplete="off">'+
            '<button class="chat-send-btn" onclick="sendChatMessage()"><i class="fas fa-paper-plane"></i></button>'+
        '</div>'+
        '</div>'
    );

    // Marquer messages admin comme lus
    if (myConv.unread > 0) {
        var all = loadConversations();
        var idx = all.findIndex(function(c){ return c.uid === State.user.uid; });
        if (idx >= 0) { all[idx].unread = 0; saveConversations(all); }
        updateChatBadge();
    }
    setTimeout(function(){
        var main = $('main-content');
        if (main) main.scrollTop = main.scrollHeight;
        var inp = $('chat-input');
        if (inp) {
            inp.focus();
            inp.addEventListener('keydown', function(e){ if (e.key==='Enter') sendChatMessage(); });
        }
    }, 100);
}

function renderAdminChat() {
    if (State.adminChatUid) {
        var conv = loadConversations().find(function(c){ return c.uid === State.adminChatUid; });
        if (conv) { renderAdminChatThread(conv); return; }
        State.adminChatUid = null;
    }
    var convs = loadConversations();
    var list  = convs.length
        ? convs.map(function(c){
            var last = c.messages && c.messages.length ? c.messages[c.messages.length-1] : null;
            var awaitingReply = last && last.from === 'user';
            return '<div class="admin-user-card" onclick="openAdminThread(\''+c.uid+'\')" style="cursor:pointer">'+
                '<div style="width:40px;height:40px;border-radius:10px;background:var(--green);display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:900;color:white;flex-shrink:0">'+getInitials(c.name)+'</div>'+
                '<div class="admin-user-info">'+
                    '<p class="admin-user-name">'+escHtml(c.name)+'</p>'+
                    '<p class="admin-user-email" style="margin-top:1px">'+escHtml(last ? last.text : '—')+'</p>'+
                '</div>'+
                (awaitingReply
                    ? '<span style="background:var(--red);color:white;border-radius:10px;padding:2px 8px;font-size:11px;font-weight:700;flex-shrink:0">Rép.</span>'
                    : '<i class="fas fa-chevron-right" style="color:var(--txt3)"></i>')+
            '</div>';
        }).join('')
        : '<div style="text-align:center;padding:40px;color:var(--txt3)"><div style="font-size:48px;margin-bottom:12px">💬</div><p>Aucune conversation pour le moment.</p></div>';

    setContent(
        '<div class="page-enter">'+
        '<div style="padding:16px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:12px">'+
            '<div style="width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,var(--red),var(--red-dark));display:flex;align-items:center;justify-content:center;font-size:20px">🤖</div>'+
            '<div><p style="font-size:16px;font-weight:800">Conversations Support</p><p style="font-size:11px;color:var(--txt3)">'+convs.length+' conversation(s)</p></div>'+
        '</div>'+
        '<div style="padding:12px 16px">'+list+'</div>'+
        '</div>'
    );
}

function renderAdminChatThread(conv) {
    var msgsHtml = conv.messages && conv.messages.length
        ? conv.messages.map(function(m){
            var isUser = m.from === 'user';
            var label  = m.from === 'bot' ? '🤖 SayonBot' : m.from === 'admin' ? '👑 Vous (Admin)' : escHtml(conv.name);
            return '<div style="display:flex;flex-direction:column;align-items:'+(isUser?'flex-end':'flex-start')+'">'+
                '<div style="font-size:10px;color:var(--txt3);font-weight:700;margin-bottom:3px;'+(isUser?'margin-right:4px':'margin-left:4px')+'">'+label+'</div>'+
                '<div class="chat-bubble chat-'+m.from+'">'+escHtml(m.text)+
                    '<div style="font-size:9px;opacity:.5;margin-top:4px;text-align:right">'+formatTime(m.time)+'</div>'+
                '</div>'+
            '</div>';
        }).join('')
        : '<div style="text-align:center;padding:20px;color:var(--txt3)">Aucun message</div>';

    setContent(
        '<div class="page-enter chat-page">'+
        '<div class="chat-header">'+
            '<button onclick="State.adminChatUid=null;navigate(\'support\')" style="color:var(--txt2);font-size:18px;padding:4px 8px"><i class="fas fa-arrow-left"></i></button>'+
            '<div>'+
                '<p style="font-size:15px;font-weight:800">'+escHtml(conv.name)+'</p>'+
                '<p style="font-size:11px;color:var(--txt3)">'+escHtml(conv.email||'')+'</p>'+
            '</div>'+
        '</div>'+
        '<div class="chat-messages" id="chat-messages">'+msgsHtml+'</div>'+
        '<div class="chat-input-row">'+
            '<input class="chat-input" id="admin-reply-input" type="text" placeholder="Répondre en tant qu\'Admin…" autocomplete="off">'+
            '<button class="chat-send-btn" onclick="sendAdminReply(\''+conv.uid+'\')"><i class="fas fa-paper-plane"></i></button>'+
        '</div>'+
        '</div>'
    );
    setTimeout(function(){
        var main = $('main-content');
        if (main) main.scrollTop = main.scrollHeight;
        var inp = $('admin-reply-input');
        if (inp) {
            inp.focus();
            inp.addEventListener('keydown', function(e){ if (e.key==='Enter') sendAdminReply(conv.uid); });
        }
    }, 100);
}

window.sendChatMessage = function() {
    var inp  = $('chat-input');
    if (!inp) return;
    var text = inp.value.trim();
    if (!text || !State.user) return;
    inp.value = '';

    var convs = loadConversations();
    var idx   = convs.findIndex(function(c){ return c.uid === State.user.uid; });
    var msg   = { from:'user', text:text, time:new Date().toISOString() };
    if (idx < 0) {
        convs.push({ uid:State.user.uid, name:State.user.name, email:State.user.email, messages:[msg], unread:0 });
    } else {
        convs[idx].messages.push(msg);
    }
    saveConversations(convs);
    renderUserChat();

    // Réponse bot après 800ms
    setTimeout(function() {
        var botText = getBotResponse(text);
        var c2  = loadConversations();
        var i2  = c2.findIndex(function(c){ return c.uid === State.user.uid; });
        if (i2 >= 0) { c2[i2].messages.push({ from:'bot', text:botText, time:new Date().toISOString() }); saveConversations(c2); }
        renderUserChat();
        updateChatBadge();
    }, 800);
};

window.sendAdminReply = function(uid) {
    var inp  = $('admin-reply-input');
    if (!inp) return;
    var text = inp.value.trim();
    if (!text) return;

    var convs = loadConversations();
    var idx   = convs.findIndex(function(c){ return c.uid === uid; });
    if (idx < 0) return;
    convs[idx].messages.push({ from:'admin', text:text, time:new Date().toISOString() });
    convs[idx].unread = (convs[idx].unread || 0) + 1;
    saveConversations(convs);
    toast('Réponse envoyée !','success');
    State.adminChatUid = uid;
    navigate('support');
};

window.openAdminThread = function(uid) {
    State.adminChatUid = uid;
    navigate('support');
};

/* ============================================================
   PAGE : ADMIN (accès réservé au créateur souaresayon@gmail.com)
   ============================================================ */
function renderAdmin() {
    if (!isAdmin()) { navigate('home'); return; }
    var users    = loadUsers();
    var products = loadProducts();
    var merchants= users.filter(function(u){ return u.accountType==='merchant'; });
    var banned   = users.filter(function(u){ return u.banned; });

    var userCards = users.length ? users.map(function(u) {
        var isMerchantAcc = u.accountType === 'merchant';
        var typeColor = isMerchantAcc ? 'var(--red)' : 'var(--green)';
        var typeBg    = isMerchantAcc ? 'rgba(206,17,38,.15)' : 'rgba(0,154,68,.15)';
        var typeLabel = isMerchantAcc ? '🏪 Commerçant' : '👤 Client';
        return '<div class="admin-user-card'+(u.banned?' banned':'')+'">'+
            '<div style="width:42px;height:42px;border-radius:12px;background:'+(u.color||typeColor)+';display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:900;color:white;flex-shrink:0">'+getInitials(u.name)+'</div>'+
            '<div class="admin-user-info">'+
                '<p class="admin-user-name">'+escHtml(u.name)+'</p>'+
                '<p class="admin-user-email">'+escHtml(u.email)+'</p>'+
                '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">'+
                    '<span class="admin-user-type" style="background:'+typeBg+';color:'+typeColor+'">'+typeLabel+'</span>'+
                    (u.banned ? '<span class="admin-user-type" style="background:rgba(206,17,38,.15);color:var(--red)">⛔ Banni</span>' : '')+
                '</div>'+
            '</div>'+
            '<div class="admin-user-actions">'+
                (u.banned
                    ? '<button class="admin-action-btn admin-unban-btn" onclick="adminUnban(\''+u.uid+'\')"><i class="fas fa-check"></i> Débannir</button>'
                    : '<button class="admin-action-btn admin-ban-btn"   onclick="adminBan(\''+u.uid+'\')"><i class="fas fa-ban"></i> Bannir</button>')+
                '<button class="admin-action-btn admin-pwd-btn" onclick="adminResetPwd(\''+u.uid+'\',\''+escHtml(u.name)+'\')"><i class="fas fa-key"></i> Réinit.</button>'+
            '</div>'+
        '</div>';
    }).join('') : '<div style="text-align:center;padding:40px;color:var(--txt3)">Aucun utilisateur inscrit pour le moment.</div>';

    setContent(
        '<div class="page-enter">'+
        '<div class="admin-header">'+
            '<div class="admin-badge"><i class="fas fa-shield-alt"></i> Espace Administrateur</div>'+
            '<h1 style="font-size:22px;font-weight:900;margin-bottom:4px">Administration</h1>'+
            '<p style="font-size:13px;color:var(--txt3)">SayonMarket — Tableau de bord créateur</p>'+
        '</div>'+
        '<div class="admin-stats-grid">'+
            '<div class="admin-stat-card"><div class="admin-stat-val">'+users.length+'</div><div class="admin-stat-label">Utilisateurs</div></div>'+
            '<div class="admin-stat-card"><div class="admin-stat-val">'+merchants.length+'</div><div class="admin-stat-label">Commerçants</div></div>'+
            '<div class="admin-stat-card"><div class="admin-stat-val">'+products.length+'</div><div class="admin-stat-label">Produits</div></div>'+
            '<div class="admin-stat-card"><div class="admin-stat-val">'+banned.length+'</div><div class="admin-stat-label">Bannis</div></div>'+
        '</div>'+
        (function(){
            var convs    = loadConversations();
            var awaiting = convs.filter(function(c){ var ms=c.messages; return ms.length && ms[ms.length-1].from==='user'; }).length;
            return '<div style="padding:0 16px 12px">'+
                '<h2 style="font-size:15px;font-weight:800;margin-bottom:10px;color:var(--txt2)">💬 Support Client ('+convs.length+')</h2>'+
                '<div style="background:var(--card);border-radius:var(--radius-lg);padding:14px 16px;border:1px solid var(--border);display:flex;align-items:center;justify-content:space-between">'+
                    '<div>'+
                        '<p style="font-size:14px;font-weight:700">'+convs.length+' conversation'+(convs.length!==1?'s':'')+'</p>'+
                        '<p style="font-size:12px;color:var(--txt3);margin-top:2px">'+awaiting+' en attente de réponse</p>'+
                    '</div>'+
                    '<button onclick="navigate(\'support\')" style="background:var(--red);color:white;border:none;border-radius:10px;padding:8px 16px;font-weight:700;font-size:13px;cursor:pointer">Voir tout</button>'+
                '</div>'+
            '</div>';
        })()+
        '<div style="padding:0 16px 16px">'+
            '<h2 style="font-size:15px;font-weight:800;margin-bottom:12px;color:var(--txt2)">👥 Tous les utilisateurs ('+users.length+')</h2>'+
            userCards+
        '</div>'+
        '<div class="app-footer"><p class="powered-by">🛡️ Admin SayonMarket · <strong>sayon224dev</strong></p></div>'+
        '</div>'
    );
}

window.adminBan = function(uid) {
    if (!confirm('Bannir cet utilisateur ? Il ne pourra plus se connecter.')) return;
    var users = loadUsers();
    var idx   = users.findIndex(function(u){ return u.uid === uid; });
    if (idx < 0) return;
    users[idx].banned = true;
    saveUsers(users);
    toast('Utilisateur banni.', 'info');
    renderAdmin();
};

window.adminUnban = function(uid) {
    var users = loadUsers();
    var idx   = users.findIndex(function(u){ return u.uid === uid; });
    if (idx < 0) return;
    users[idx].banned = false;
    saveUsers(users);
    toast('Utilisateur débanni.', 'success');
    renderAdmin();
};

window.adminResetPwd = function(uid, name) {
    var newPwd = prompt('Nouveau mot de passe pour ' + name + ' :', '');
    if (!newPwd || newPwd.trim().length < 6) {
        if (newPwd !== null) toast('Mot de passe trop court (min. 6 caractères)', 'error');
        return;
    }
    var users = loadUsers();
    var idx   = users.findIndex(function(u){ return u.uid === uid; });
    if (idx < 0) return;
    users[idx].password = newPwd.trim();
    saveUsers(users);
    toast('Mot de passe réinitialisé pour ' + name, 'success');
};

/* ============================================================
   ROUTEUR CENTRAL
   ============================================================ */
function renderPage(page) {
    // Retirer les flèches de défilement sur les pages qui n'en ont pas besoin
    if (['home','product','shop','auth','dashboard','profile','favorites','messages','admin'].indexOf(page) >= 0) {
        removeScrollArrows();
    }
    switch(page) {
        case 'home':        renderHome();        break;
        case 'search':      renderSearch();      break;
        case 'product':     renderProduct(State.currentProduct); break;
        case 'shop':        renderShop(State.currentShop);       break;
        case 'shops':       renderShops();       break;
        case 'categories':  renderCategories();  break;
        case 'auth':        renderAuth();        break;
        case 'dashboard':   renderDashboard();   break;
        case 'add-product': renderAddProduct();  break;
        case 'my-products': renderMyProducts();  break;
        case 'favorites':   renderFavorites();   break;
        case 'profile':     renderProfile();     break;
        case 'messages':    renderMessages();    break;
        case 'stats':       renderStats();       break;
        case 'settings':    renderSettings();    break;
        case 'support':     renderSupport();     break;
        case 'admin':       renderAdmin();       break;
        default:            renderHome();
    }
}

/* ============================================================
   ÉVÉNEMENTS
   ============================================================ */
function setupEvents() {
    document.querySelectorAll('.nav-item').forEach(function(btn) {
        btn.addEventListener('click', function() {
            var page = btn.dataset.page;
            if (page === 'add-product') {
                if (!State.user) { toast('Connectez-vous pour publier','info'); navigate('auth'); return; }
                if (!isMerchant()) { navigate('add-product'); return; }
            }
            if (page === 'profile' && isMerchant()) { navigate('dashboard'); return; }
            if (page === 'profile' && isAdmin())    { navigate('admin');     return; }
            navigate(page);
        });
    });
    $('back-btn').addEventListener('click', goBack);
    $('header-search-btn').addEventListener('click', function(){ navigate('search'); });
    $('header-fav-btn').addEventListener('click', function(){ navigate('favorites'); });
}

/* ============================================================
   INITIALISATION
   ============================================================ */
function init() {
    State.products = loadProducts();
    State.shops    = loadShops();
    State.user     = loadCurrentUser();
    State.favorites= loadFavorites();

    setTimeout(function() {
        var screen = $('loading-screen');
        var app    = $('app');
        if (screen) { screen.style.opacity='0'; screen.style.transition='opacity .5s'; setTimeout(function(){ screen.style.display='none'; },500); }
        if (app)    app.classList.remove('hidden');
        initTicker();       // Lancer le ticker publicitaire
        initScrollButton(); // Initialiser le bouton scroll-to-top
        setupEvents();
        updateNavForUser();
        navigate('home');
    }, 1600);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

/* ---- Exposer globalement pour les onclick ---- */
window.State          = State;
window.navigate       = navigate;
window.goBack         = goBack;
window.toast          = toast;
window.formatPrice    = formatPrice;
window.openWhatsApp   = openWhatsApp;
window.setAuthMode    = window.setAuthMode;
window.setAuthType    = window.setAuthType;
window.handleLogout   = window.handleLogout;
