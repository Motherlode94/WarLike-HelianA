// Extra activities are declarative and run through the existing quiz UI.
// Symbols are teaching aids, not validated AAC pictograms.
export const EXTRA_GAMES=Object.freeze([
 {id:'colors',name:'Les couleurs',icon:'🎨',goal:'Reconnaître des couleurs'},
 {id:'numbers',name:'Les nombres',icon:'🔢',goal:'Identifier les nombres'},
 {id:'counting',name:'Je compte',icon:'🧮',goal:'Compter des objets'},
 {id:'shapes',name:'Les formes',icon:'🔷',goal:'Reconnaître des formes'},
 {id:'opposites',name:'Les contraires',icon:'↔️',goal:'Comparer deux notions'},
 {id:'directions',name:'Je me repère',icon:'🧭',goal:'Comprendre les directions'},
 {id:'patterns',name:'La suite logique',icon:'🧩',goal:'Observer une suite et la compléter'},
 {id:'everyday',name:'Je fais un choix',icon:'🌱',goal:'Pratiquer les choix et la vie quotidienne'},
 {id:'animals',name:'Les animaux',icon:'🐾',goal:'Reconnaître des animaux et leurs habitudes'},
 {id:'weather',name:'La météo',icon:'🌦️',goal:'Observer le temps et choisir ses vêtements'},
 {id:'calendar',name:'Jours et saisons',icon:'📅',goal:'Se repérer dans la semaine et l’année'},
 {id:'body',name:'Mon corps',icon:'🖐️',goal:'Nommer les parties du corps et leur rôle'}
]);
const q=(prompt,choices,correct,explanation)=>Object.freeze({prompt,choices:Object.freeze(choices),correct,explanation});
export const EXTRA_BANKS=Object.freeze({
 colors:[
  q('Quelle couleur est une fraise mûre ?',['Rouge','Bleu','Vert'],0,'Une fraise mûre est souvent rouge.'),
  q('Quelle couleur associe-t-on généralement au ciel clair ?',['Orange','Bleu','Violet'],1,'Un ciel clair paraît souvent bleu.'),
  q('Quelle couleur associe-t-on à une feuille verte ?',['Rouge','Jaune','Vert'],2,'Une feuille peut être verte.')
 ],
 numbers:[
  q('Quel nombre vient juste après 1 ?',['2','4','6'],0,'Après 1, on trouve 2.'),
  q('Quel chiffre représente trois ?',['7','3','9'],1,'Le chiffre 3 représente trois.'),
  q('Quel nombre vient juste avant 5 ?',['6','3','4'],2,'Juste avant 5, il y a 4.')
 ],
 counting:[
  q('Combien de pommes vois-tu ? 🍎 🍎',['2','3','4'],0,'Il y a deux pommes.'),
  q('Combien de ballons vois-tu ? 🎈 🎈 🎈',['1','3','5'],1,'Il y a trois ballons.'),
  q('Combien de fleurs vois-tu ? 🌸 🌸 🌸 🌸',['2','3','4'],2,'Il y a quatre fleurs.')
 ],
 shapes:[
  q('Quelle forme ressemble à une roue ?',['Cercle','Triangle','Carré'],0,'Une roue est généralement ronde.'),
  q('Quelle forme a trois côtés ?',['Cercle','Triangle','Rectangle'],1,'Un triangle a trois côtés.'),
  q('Quelle forme a quatre côtés de même longueur et quatre angles droits ?',['Triangle','Cercle','Carré'],2,'Un carré possède quatre côtés égaux et quatre angles droits.')
 ],
 opposites:[
  q('Quel est le contraire de « grand » ?',['Petit','Rapide','Lourd'],0,'Grand et petit sont des contraires.'),
  q('Quel est le contraire de « chaud » ?',['Haut','Froid','Clair'],1,'Chaud et froid sont des contraires.'),
  q('Quel est le contraire de « ouvert » ?',['Grand','Long','Fermé'],2,'Ouvert et fermé sont des contraires.')
 ],
 directions:[
  q('La flèche ← indique quelle direction ?',['Gauche','Droite','Haut'],0,'La flèche pointe vers la gauche.'),
  q('La flèche → indique quelle direction ?',['Bas','Droite','Gauche'],1,'La flèche pointe vers la droite.'),
  q('La flèche ↑ indique quelle direction ?',['Bas','Droite','Haut'],2,'La flèche pointe vers le haut.')
 ],
 patterns:[
  q('Complète : 🔴 🔵 🔴 🔵 🔴 ...',['🔵','🔴','🟢'],0,'La suite alterne rouge et bleu.'),
  q('Complète : ⭐ 🌙 ⭐ 🌙 ⭐ ...',['⭐','🌙','☀️'],1,'La suite alterne étoile et lune.'),
  q('Complète : 1, 2, 3, ...',['5','2','4'],2,'Après 3, vient 4.')
 ],
 everyday:[
  q('Tu as besoin de faire une pause. Que peux-tu dire ?',['Je voudrais une pause.','Je dois continuer.','Je ne peux rien dire.'],0,'Tu as le droit de demander une pause.'),
  q('Tu ne comprends pas une consigne. Que peux-tu faire ?',['Faire semblant','Demander de répéter','Abandonner obligatoirement'],1,'Demander une explication est possible.'),
  q('Une personne dit non à une activité. Que peux-tu faire ?',['Insister','Ignorer son avis','Respecter son choix'],2,'Un refus doit être respecté.')
 ],
 animals:[
  q('Quel animal dit « miaou » ?',['Le chat','Le chien','La vache'],0,'Le chat miaule.'),
  q('Quel animal vit dans l’eau ?',['Le lapin','Le poisson','Le cheval'],1,'Le poisson vit dans l’eau.'),
  q('Quel animal donne du lait à la ferme ?',['Le coq','Le papillon','La vache'],2,'La vache donne du lait.'),
  q('Quel animal peut voler ? 🐦',['L’oiseau','Le cochon','La tortue'],0,'L’oiseau a des ailes pour voler.'),
  q('Quel animal aboie ?',['Le mouton','Le chien','Le canard'],1,'Le chien aboie.'),
  q('Quel animal porte une carapace ?',['Le chat','Le cheval','La tortue'],2,'La tortue porte une carapace.')
 ],
 weather:[
  q('Il pleut dehors. 🌧️ Que peux-tu prendre ?',['Un parapluie','Des lunettes de soleil','Un maillot de bain'],0,'Un parapluie protège de la pluie.'),
  q('Il fait très froid. ❄️ Que peux-tu mettre ?',['Un short','Un manteau','Des sandales'],1,'Un manteau tient chaud.'),
  q('Le soleil brille fort. ☀️ Que peux-tu porter ?',['Une écharpe','Des gants','Un chapeau'],2,'Un chapeau protège du soleil.'),
  q('Que tombe-t-il du ciel quand il neige ?',['Des flocons','Des feuilles','Du sable'],0,'La neige tombe en flocons.'),
  q('Que voit-on parfois après la pluie, avec le soleil ? 🌈',['Une étoile','Un arc-en-ciel','La lune'],1,'Un arc-en-ciel peut apparaître après la pluie.'),
  q('Qu’est-ce qui fait bouger les feuilles des arbres ?',['La neige','Le soleil','Le vent'],2,'Le vent fait bouger les feuilles.')
 ],
 calendar:[
  q('Quel jour vient juste après lundi ?',['Mardi','Jeudi','Samedi'],0,'Après lundi, c’est mardi.'),
  q('Quelle saison est souvent la plus froide ?',['L’été','L’hiver','Le printemps'],1,'L’hiver est souvent la saison la plus froide.'),
  q('Quel jour vient juste avant dimanche ?',['Lundi','Mercredi','Samedi'],2,'Juste avant dimanche, c’est samedi.'),
  q('En quelle saison les feuilles tombent-elles souvent des arbres ? 🍂',['L’automne','L’été','Le printemps'],0,'En automne, beaucoup d’arbres perdent leurs feuilles.'),
  q('Combien y a-t-il de jours dans une semaine ?',['Cinq','Sept','Dix'],1,'Une semaine compte sept jours.'),
  q('Quelle saison est souvent la plus chaude ?',['L’hiver','L’automne','L’été'],2,'L’été est souvent la saison la plus chaude.')
 ],
 body:[
  q('Avec quoi vois-tu ? 👀',['Les yeux','Les oreilles','Les pieds'],0,'On voit avec les yeux.'),
  q('Avec quoi entends-tu les sons ?',['Le nez','Les oreilles','Les genoux'],1,'On entend avec les oreilles.'),
  q('Avec quoi sens-tu les odeurs ?',['Les mains','Les cheveux','Le nez'],2,'On sent les odeurs avec le nez.'),
  q('Qu’est-ce qui te sert à tenir un crayon ?',['La main','Le pied','Le dos'],0,'La main tient le crayon.'),
  q('Où mets-tu tes chaussures ?',['Aux mains','Aux pieds','Sur la tête'],1,'Les chaussures se mettent aux pieds.'),
  q('Qu’est-ce qui te sert à goûter les aliments ?',['Le coude','L’épaule','La langue'],2,'La langue sert à goûter.')
 ]
});
export function selectExtraQuestion(id,round,level){
 const bank=Object.hasOwn(EXTRA_BANKS,id)?EXTRA_BANKS[id]:null;
 if(!bank||!Number.isInteger(round)||round<0)return null;
 const item=bank[round%bank.length];
 // Découverte: two choices, Pratique and Défi: three. Always retain correct answer.
 const available=level==='découverte'
  ?item.choices.map((value,index)=>({value,index})).filter((option)=>option.index===item.correct||option.index===(item.correct+1)%item.choices.length)
  :item.choices.map((value,index)=>({value,index}));
 return {...item,choices:available.map(option=>option.value),correct:available.findIndex(option=>option.index===item.correct)};
}
