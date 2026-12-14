/**
 * Les formules pour les restaurants : la feuille de papier de l'accueil (components/Offers.tsx)
 * et les données structurées. En français seulement, comme l'accueil.
 * Les mots entre **deux astérisques** sont mis en valeur.
 */
export const offre = {
  label: 'Formules',
  heading: 'Deux formules, des prix clairs.',
  intro: 'La différence est simple : avec la première, vous fournissez vos photos. Avec la seconde, je viens les faire dans votre restaurant.',
  /** Sur téléphone, au-dessus des deux fiches à faire glisser */
  tabsLabel: 'Choisir une formule',
  launch: {
    title: 'Offre de lancement',
    price: 'avec l’offre de lancement',
    text: '**−30 % pour mes trois premiers clients**, sur les deux formules.',
  },
  packs: [
    {
      name: 'Site Essentiel',
      tag: '',
      price: '990 €',
      launchPrice: '693 €',
      text: 'Un site web professionnel pour présenter votre restaurant, où vos clients trouvent facilement toutes les informations importantes.',
      lead: 'Ce qui est inclus',
      includes: [
        'Une ou deux pages : le restaurant, le menu, les infos pratiques, le contact',
        'Un menu facile à lire sur téléphone',
        'Adresse, horaires, téléphone et plan d’accès',
        'Votre lien de réservation, si vous en avez un',
        'Un design fait pour vous, sur mobile et ordinateur',
        'Les bases du référencement local sur Google',
        'La mise en ligne',
        '5 séries de modifications incluses, avant la mise en ligne',
        'Livré en 2 à 3 semaines, dès que j’ai tous vos contenus',
        '5 petites modifications offertes dans les 3 mois après la mise en ligne',
      ],
      note: 'Vous fournissez les textes, le logo et les photos. La fiche Google est en option.',
      cta: 'Parler du Site Essentiel',
      message: 'Bonjour Alessio, je suis intéressé par le Site Essentiel pour mon restaurant.',
    },
    {
      name: 'Site Signature',
      tag: 'Conseillé',
      price: '1 690 €',
      launchPrice: '1 183 €',
      text: 'Une solution complète : le site et des photos professionnelles, pour présenter votre restaurant de façon cohérente et valoriser son identité.',
      lead: 'Tout le Site Essentiel, et en plus',
      includes: [
        'Une séance photo dans votre restaurant : vos plats, vos produits, les détails et l’ambiance',
        'Le tri et les retouches des photos, les meilleures sur votre site',
        'Les autres photos finales, livrées pour Instagram et vos supports',
        'Toutes les photos livrées, à utiliser librement et sans limite de durée',
        'De courtes séquences vidéo pour animer le site',
        'Votre fiche Google, créée ou remise en ordre',
      ],
      note: 'Le nombre de photos dépend de votre carte et de votre salle. Les vidéos sont livrées sans montage complexe ; je ne fais ni Reels ni gestion de réseaux.',
      cta: 'Parler du Site Signature',
      message: 'Bonjour Alessio, je suis intéressé par le Site Signature pour mon restaurant.',
    },
  ],
  terms: [
    { title: 'Sans abonnement', text: 'Aucun forfait mensuel imposé. Cinq petites modifications, jusqu’à 30 minutes chacune, sont offertes pendant 3 mois. Ensuite, chacune coûte 30 €. Pour une demande plus importante, je vous fais un devis.' },
    { title: 'Les frais à votre charge', text: 'Le nom de domaine, l’hébergement et les abonnements à vos outils, si vous en utilisez. Ils ne sont pas compris dans le prix des formules ; leur coût est indiqué dans le devis.' },
    { title: 'Le site est à vous', text: 'Une fois le solde réglé, le site et ses contenus vous appartiennent. Le nom de domaine et l’hébergement sont à votre nom.' },
    { title: 'En complément, sur devis', text: 'Site de plus de deux pages, menu numérique, outil de réservation externe, séance photo ou vidéo supplémentaire, fonctionnalité particulière.' },
  ],
  tax: 'TVA non applicable. Les éventuels frais de déplacement sont fixés avec vous avant de commencer.',
}
