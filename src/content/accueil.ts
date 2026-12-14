/**
 * Les textes commerciaux de l'accueil, en français seulement (comme content/offre.ts) :
 * le constat, les services, l'expérience et les questions (components/Pitch.tsx), puis les
 * mots du contact (components/Contact.tsx). Tout ce qui est promis ici doit correspondre
 * aux formules et à leurs conditions (content/offre.ts).
 *
 * Réalisations : la section viendra ici quand il y aura de vrais projets à montrer.
 */
export const accueil = {
  problem: {
    label: 'Votre présence en ligne',
    heading: 'Votre restaurant est excellent. Est-ce que votre présence en ligne le montre ?',
    text: 'Votre cuisine mérite d’être mise en valeur, jusque sur internet. Pourtant, un site vieillissant, un menu difficile à consulter ou des photos peu valorisantes peuvent donner une première impression qui ne reflète pas la qualité de votre établissement.',
    cases: [
      'Un site vieillissant ou difficile à utiliser.',
      'Un menu peu lisible sur smartphone.',
      'Des photos qui ne mettent pas suffisamment en valeur vos plats.',
    ],
    conclusion: 'Je vous aide à présenter votre restaurant de manière professionnelle, avec un site adapté à vos besoins et des images qui donnent envie de découvrir votre cuisine.',
  },

  services: {
    label: 'Services',
    heading: 'Un site web et des photos, pensés ensemble.',
    text: 'Le site présente votre restaurant, les photos donnent envie d’y venir. Je m’occupe des deux : vous n’avez qu’un seul interlocuteur.',
    items: [
      { name: 'Création de site web', text: 'Votre menu, vos horaires, votre adresse et votre contact, faciles à trouver sur téléphone comme sur ordinateur.' },
      { name: 'Photographie culinaire', text: 'Je viens dans votre restaurant photographier vos plats, vos produits et votre salle.' },
      { name: 'Une présence en ligne cohérente et professionnelle', text: 'Les images sont prises pour le site, et le site est dessiné autour d’elles.' },
    ],
    pizzaAlt: 'Pizza aux champignons et à la roquette, vue de dessus.',
  },

  experience: {
    label: 'Mon expérience',
    heading: 'Je connais votre métier. Je comprends vos contraintes.',
    text: [
      'Avant de créer des sites web pour les restaurants, j’ai moi-même travaillé dans ce secteur et **géré un restaurant pendant 6 ans.**',
      'Je connais le rythme du service, les contraintes quotidiennes, l’importance d’un menu clair et la difficulté de trouver du temps pour s’occuper de sa communication.',
      'C’est cette expérience qui me permet aujourd’hui de comprendre vos besoins et de vous proposer une solution adaptée à votre établissement.',
    ],
    photo: { src: '/formation/oven', width: 760, height: 570, alt: 'Alessio, une longue pelle en main devant le four à bois allumé.' },
  },

  faq: {
    label: 'Questions fréquentes',
    heading: 'Vos questions, avant de commencer.',
    items: [
      {
        question: 'Combien de temps faut-il pour créer mon site ?',
        answer: 'Comptez 2 à 3 semaines, à partir du moment où j’ai reçu tous vos contenus.',
      },
      {
        question: 'Dois-je fournir les textes et les photos ?',
        answer: 'Les textes et le logo, oui. Pour les photos, cela dépend de la formule : avec le Site Essentiel, vous me les envoyez ; avec le Site Signature, je viens les faire dans votre restaurant.',
      },
      {
        question: 'Est-ce que je serai propriétaire de mon site ?',
        answer: 'Oui. Une fois le solde réglé, le site et ses contenus sont à vous. Le nom de domaine et l’hébergement sont à votre nom.',
      },
      {
        question: 'Pourrai-je modifier mon menu moi-même ?',
        answer: 'Non, c’est moi qui m’en occupe : vous m’envoyez les changements et je les mets en ligne. Cinq petites modifications, jusqu’à 30 minutes chacune, sont offertes pendant 3 mois ; ensuite, chacune coûte 30 €. Si vous préférez être autonome, dites-le-moi dès le départ : c’est possible sur devis.',
      },
      {
        question: 'Y a-t-il des frais après la mise en ligne ?',
        answer: 'Je ne vous impose aucun abonnement. Restent à votre charge le nom de domaine, l’hébergement et, si vous en utilisez, les abonnements à vos outils, comme la réservation. Leur coût est indiqué dans le devis.',
      },
      {
        question: 'Travaillez-vous uniquement avec des restaurants à Lyon ?',
        answer: 'Non. Je travaille à Lyon, à Roanne et aux alentours, et je peux créer votre site à distance partout en France. Pour les photos, je me déplace ; les éventuels frais de déplacement sont fixés avec vous avant de commencer.',
      },
    ],
  },

  contact: {
    cta: 'Discutons de votre projet',
    text: 'Vous avez un projet de création ou de refonte de site web ? Parlons de votre établissement et voyons ensemble comment le mettre en valeur.',
  },
}
