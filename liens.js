/*
  TOUS LES LIENS DU SITE SONT ICI.

  Ajouter un lien : copie une ligne et change les valeurs.
    nom      le texte affiché
    url      l'adresse
    icone    la classe Font Awesome (https://fontawesome.com/search?o=r&m=free)
    couleur  facultatif, la couleur de la pastille (sinon celle de l'espace)
    note     facultatif, une précision affichée sous le nom

  Les adresses en .lan et 192.168 reçoivent toutes seules la note « réseau interne ».
*/
const ESPACES = [
  {
    id: "perso",
    nom: "Perso",
    groupes: [
      {
        titre: "Mails",
        liens: [
          { nom: "Gmail perso", url: "https://mail.google.com/mail/u/0/#inbox", icone: "fa-solid fa-envelope", couleur: "#d93f33" },
          { nom: "Gmail travail", url: "https://mail.google.com/mail/u/2/#inbox", icone: "fa-solid fa-envelope", couleur: "#1a68c7" },
          { nom: "SFR", url: "https://webmail.sfr.fr/fr_FR/main.html#inbox", icone: "fa-solid fa-envelope", couleur: "#c8102e" },
        ],
      },
      {
        titre: "Stockage",
        liens: [
          { nom: "iCloud", url: "https://www.icloud.com/", icone: "fa-brands fa-apple", couleur: "#3a4654" },
          { nom: "Google Drive", url: "https://drive.google.com/drive/u/0/my-drive", icone: "fa-brands fa-google-drive", couleur: "#14804a" },
          { nom: "OneDrive", url: "https://onedrive.live.com/?id=root&cid=A16EB0DD38DDA7C2", icone: "fa-solid fa-cloud", couleur: "#0f6cbd" },
        ],
      },
      {
        titre: "Mes sites",
        liens: [
          { nom: "Magasin", url: "https://ramzere.github.io/magasin/", icone: "fa-solid fa-microchip", couleur: "#2c8a50", note: "stock de composants" },
          { nom: "FITPRO", url: "https://ramzere.github.io/SiteSport/", icone: "fa-solid fa-dumbbell", couleur: "#4b4fa8", note: "programme muscu" },
          { nom: "Pronos rugby 2027", url: "https://ramzere.github.io/pronos-rwc-2027/", icone: "fa-solid fa-ranking-star", couleur: "#c4541b" },
        ],
      },
      {
        titre: "Banque et papiers",
        liens: [
          { nom: "Banque Populaire", url: "https://www.banquepopulaire.fr/", icone: "fa-solid fa-building-columns", couleur: "#0a4f9e" },
          { nom: "Banque Postale", url: "https://www.labanquepostale.fr/particulier/connexion-espace-client.html", icone: "fa-solid fa-building-columns", couleur: "#f2c200" },
          { nom: "CIC Épargne salariale", url: "https://www.cic-epargnesalariale.fr/fr/identification/authentification.html", icone: "fa-solid fa-piggy-bank", couleur: "#00798c" },
          { nom: "PayPal", url: "https://www.paypal.com/myaccount/summary/", icone: "fa-brands fa-paypal", couleur: "#0b3a82" },
          { nom: "Allianz", url: "https://espace-client.allianz.fr/", icone: "fa-solid fa-car", couleur: "#0a5a99" },
          { nom: "CAF", url: "https://connect.caf.fr/connexionappli/dist/?forceReload=20211220&contexteAppel=caffr&urlredirect=%2Fwps%2Fmyportal%2Fcaffr%2Fmoncompte%2Ftableaudebord#/login", icone: "fa-solid fa-hand-holding-heart", couleur: "#1c6ea4" },
          { nom: "Ameli", url: "https://assure.ameli.fr/PortailAS/appmanager/PortailAS/assure?_nfpb=true&_pageLabel=as_login_page", icone: "fa-solid fa-briefcase-medical", couleur: "#0c5a8a" },
        ],
      },
      {
        titre: "Rugby",
        liens: [
          { nom: "Ovale2", url: "https://ovale2.ffr.fr/Identity/Login?ReturnUrl=%2FAccueil", icone: "fa-solid fa-football", couleur: "#1b3f8f", note: "FFR" },
          { nom: "Compétitions FFR", url: "https://competitions.ffr.fr/", icone: "fa-solid fa-trophy", couleur: "#1b3f8f" },
          { nom: "Boutique Stade Toulousain", url: "https://boutique.stadetoulousain.fr/", icone: "fa-solid fa-bag-shopping", couleur: "#c2162e" },
          { nom: "ACDC Rugby", url: "https://acdcrugby.blogspot.com/?m=1", icone: "fa-solid fa-football", couleur: "#3a4654" },
        ],
      },
      {
        titre: "Divertissement",
        liens: [
          { nom: "YouTube", url: "https://www.youtube.com/?gl=FR&hl=fr", icone: "fa-brands fa-youtube", couleur: "#e0201b" },
          { nom: "Netflix", url: "https://www.netflix.com/browse", icone: "fa-solid fa-tv", couleur: "#b20710" },
          { nom: "Disney+", url: "https://www.disneyplus.com/fr-fr/home", icone: "fa-solid fa-film", couleur: "#123a8c" },
          { nom: "Canal+", url: "https://www.canalplus.com/", icone: "fa-solid fa-tv", couleur: "#1d2733" },
          { nom: "Prime Video", url: "https://www.primevideo.com/region/eu/storefront/ref=atv_hm_mv_c_9zZ8D2_hom", icone: "fa-brands fa-amazon", couleur: "#0b74b8" },
        ],
      },
      {
        titre: "Réseaux",
        liens: [
          { nom: "WhatsApp", url: "https://web.whatsapp.com/", icone: "fa-brands fa-whatsapp", couleur: "#128c4b" },
          { nom: "Instagram", url: "https://www.instagram.com/", icone: "fa-brands fa-instagram", couleur: "#c22f78" },
          { nom: "Snapchat", url: "https://web.snapchat.com/", icone: "fa-brands fa-snapchat", couleur: "#fbe600" },
          { nom: "LinkedIn", url: "https://www.linkedin.com/feed/", icone: "fa-brands fa-linkedin-in", couleur: "#0a66c2" },
        ],
      },
      {
        titre: "IA",
        liens: [
          { nom: "Claude", url: "https://claude.ai/", icone: "fa-brands fa-claude", couleur: "#b5532f" },
          { nom: "ChatGPT", url: "https://chatgpt.com/", icone: "fa-brands fa-openai", couleur: "#0f7a63" },
          { nom: "Gemini", url: "https://gemini.google.com/app", icone: "fa-brands fa-google", couleur: "#3a66d6" },
          { nom: "Grok", url: "https://grok.com/", icone: "fa-brands fa-x-twitter", couleur: "#1d2733" },
        ],
      },
      {
        titre: "Code",
        liens: [
          { nom: "GitHub", url: "https://github.com/Ramzere?tab=repositories", icone: "fa-brands fa-github", couleur: "#24303d" },
          { nom: "GitLab", url: "https://gitlab.com/", icone: "fa-brands fa-gitlab", couleur: "#cf4418" },
          { nom: "Netlify", url: "https://app.netlify.com/", icone: "fa-solid fa-globe", couleur: "#067a75" },
          { nom: "Font Awesome", url: "https://fontawesome.com/search?o=r&m=free", icone: "fa-brands fa-font-awesome", couleur: "#2f6fbf", note: "icônes du site" },
        ],
      },
      {
        titre: "Vrac",
        liens: [
          { nom: "Arbre généalogique", url: "https://www.myheritage.fr/site-family-tree-1662790042/rodriguez?newTree=", icone: "fa-solid fa-tree", couleur: "#2f7d4a" },
          { nom: "Histoire de Deyme", url: "https://deymeaufildesrues.wordpress.com/", icone: "fa-solid fa-book-open", couleur: "#96502e" },
          { nom: "Karting", url: "https://www.apex-timing.com/gokarts/login.php?center=638&return=%2Fgokarts%2Fmember_dashboard.php%3Fcenter%3D638", icone: "fa-solid fa-flag-checkered", couleur: "#3a4654" },
        ],
      },
    ],
  },
  {
    id: "leroy",
    nom: "Leroy Automation",
    groupes: [
      {
        titre: "Au quotidien",
        liens: [
          { nom: "Kelio", url: "https://agon-electronics.kelio.io/open/login#index", icone: "fa-solid fa-clock", note: "badgeage" },
          { nom: "Sciforma", url: "https://leroy-pmo.sciforma.net/sciforma/#Login", icone: "fa-solid fa-list-check" },
          { nom: "TEDD", url: "https://leroyautomation.tedd.fr/Account/Login?ReturnUrl=%2FPayslips%2FMySpace", icone: "fa-solid fa-file-invoice", note: "fiches de paie" },
          { nom: "Foederis", url: "https://www.elsatis.fr/jFoedLEROY_AUTOMATION/#", icone: "fa-solid fa-clipboard-list" },
        ],
      },
      {
        titre: "Code et documentation",
        liens: [
          { nom: "GitLab IVVQ", url: "https://gitlab.lai.lan/ivvq", icone: "fa-brands fa-gitlab", couleur: "#cf4418" },
          { nom: "GED", url: "https://gedprd.lai.lan/vdoc/easysite/ged/activite", icone: "fa-solid fa-folder-open" },
        ],
      },
      {
        titre: "Tickets",
        liens: [
          { nom: "Mes tickets TRAC", url: "https://subtrac.lai.lan/trac/nc/nc-rd/query?status=assigned&status=infoneeded&status=infoneeded_assigned&status=infoneeded_new&status=infoneeded_review&status=infoneeded_testing&status=modification_status&status=new&status=review&status=testing&reporter=%7Eremi.rodriguez&col=id&col=summary&col=status&col=priority&col=milestone&col=severity&col=time&order=priority", icone: "fa-solid fa-ticket", couleur: "#a83a52" },
          { nom: "Accueil TRAC", url: "https://subtrac.lai.lan/trac/nc/nc-rd/wiki", icone: "fa-solid fa-house", couleur: "#a83a52" },
          { nom: "Tickets GLPI", url: "https://support-si.lai.lan/index.php?redirect=%2Ffront%2Fcentral.php?error=3", icone: "fa-solid fa-headset", couleur: "#a83a52", note: "support SI, réseau interne" },
        ],
      },
      {
        titre: "Relais",
        liens: [
          { nom: "Commande des relais", url: "http://192.168.0.123/index.htm", icone: "fa-solid fa-toggle-on", couleur: "#4a6076" },
          { nom: "Configuration des relais", url: "http://192.168.0.123/_config5.htm", icone: "fa-solid fa-sliders", couleur: "#4a6076" },
        ],
      },
      {
        titre: "Manger",
        liens: [
          { nom: "Jeudi sacré", url: "https://ramzere.github.io/commande-kebab/", icone: "fa-solid fa-burger", couleur: "#b8462a", note: "commande kebab" },
          { nom: "Refectory", url: "https://www.refectory.fr/carte", icone: "fa-solid fa-utensils", couleur: "#2f7d4a" },
          { nom: "Uber Eats", url: "https://www.ubereats.com/fr/feed?diningMode=DELIVERY&pl=JTdCJTIyYWRkcmVzcyUyMiUzQSUyMjI1MCUyMFJ1ZSUyME1heCUyMFBsYW5jayUyMiUyQyUyMnJlZmVyZW5jZSUyMiUzQSUyMjZhMzY4ZTdhLWM3YjEtODNkZi1lNTM0LTFmNzY4ZTE3OGQzNiUyMiUyQyUyMnJlZmVyZW5jZVR5cGUlMjIlM0ElMjJ1YmVyX3BsYWNlcyUyMiUyQyUyMmxhdGl0dWRlJTIyJTNBNDMuNTUxMzM1MyUyQyUyMmxvbmdpdHVkZSUyMiUzQTEuNTEyNjcwNyU3RA%3D%3D", icone: "fa-solid fa-motorcycle", couleur: "#1d2733" },
        ],
      },
      {
        titre: "CSE",
        liens: [
          { nom: "Site du CSE", url: "https://cse-leroy.com/", icone: "fa-solid fa-users" },
          { nom: "Leeto", url: "https://app.leeto.co/espace-salarie/leeshop/a-la-une", icone: "fa-solid fa-gift", couleur: "#7a4bb0" },
          { nom: "Pronostics", url: "https://app.scorecast.fr/competition/forecasts", icone: "fa-solid fa-futbol", couleur: "#2f7d4a", note: "Scorecast" },
        ],
      },
    ],
  },
  {
    id: "cesi",
    nom: "CESI",
    groupes: [
      {
        titre: "Important",
        liens: [
          { nom: "ENT", url: "https://ent.cesi.fr/identification/wayf", icone: "fa-solid fa-user-graduate" },
          { nom: "Theia", url: "https://elffe.theia.fr/login", icone: "fa-solid fa-eye" },
          { nom: "Drive Lucas", url: "https://drive.google.com/drive/u/0/folders/1DQCd4jetTnQt3hhc6SZ81GnvBAB_wAhq", icone: "fa-brands fa-google-drive", couleur: "#14804a" },
        ],
      },
      {
        titre: "Sites des profs",
        liens: [
          { nom: "Jules Hamdan", url: "https://juleshamdan.framer.website/enseignement", icone: "fa-solid fa-square-root-variable", couleur: "#4b4fa8" },
          { nom: "Bertrand Vandeportaele", url: "https://bvdp.inetdoc.net/wiki/doku.php?id=start", icone: "fa-solid fa-code", couleur: "#4b4fa8" },
        ],
      },
      {
        titre: "Outils",
        liens: [
          { nom: "Global Exam", url: "https://moodle.cesi.fr/course/view.php?id=5790", icone: "fa-solid fa-language", couleur: "#0a5a99", note: "anglais" },
          { nom: "Wokwi", url: "https://wokwi.com/", icone: "fa-solid fa-microchip", couleur: "#2c8a50", note: "simulateur Arduino et ESP32" },
        ],
      },
      {
        titre: "IA",
        liens: [
          { nom: "Claude", url: "https://claude.ai/", icone: "fa-brands fa-claude", couleur: "#b5532f" },
          { nom: "ChatGPT", url: "https://chatgpt.com/", icone: "fa-brands fa-openai", couleur: "#0f7a63" },
          { nom: "Gemini", url: "https://gemini.google.com/app", icone: "fa-brands fa-google", couleur: "#3a66d6" },
          { nom: "Grok", url: "https://grok.com/", icone: "fa-brands fa-x-twitter", couleur: "#1d2733" },
        ],
      },
    ],
  },
];

/* Favoris affichés tant que tu n'as pas choisi les tiens avec les étoiles (noms exacts). */
const FAVORIS_DE_DEPART = ["Gmail perso", "Kelio", "ENT", "Google Drive", "ChatGPT", "YouTube"];

/* Lieu utilisé pour la météo et le lever du soleil. */
const LIEU = { nom: "Labège", latitude: 43.531, longitude: 1.532 };
