import type { FamilyDefinition, Rng } from '@/types/bank';
import { rows } from './kit';

interface S { f: string; t: string; i: string }
const params = (fs: string[]) => (rng: Rng): S => ({ f: rng.pick(fs), t: rng.pick(['tab', 'valeurs', 'notes']), i: 'i' });
const note = 'La fonction peut être écrite avec ou sans `static`. Les variables fournies sont les **paramètres** de la fonction.';

const family: FamilyDefinition<S> = {
  id: 'fnTab', title: 'Fonctions avec tableaux, chaînes et saisie', notions: { primary: 'N24-fonctions-tableaux-chaines', secondary: ['N23-fonctions-definition', 'N14-parcours-tableau', 'N22-string-mots'] }, kind: 'members',
  variants: [
    {
      id: 'ecart', label: 'écart entre le maximum et le minimum', difficulty: 3, estimatedMinutes: 9, params: params(['ecart', 'amplitude', 'etendue']),
      statement: (p) => `Écrire une fonction \`${p.f}\` qui prend en paramètre un tableau d'entiers \`${p.t}\` (au moins une valeur) et retourne l'écart entre sa plus grande et sa plus petite valeur.\n\nExemple : pour \`{4, 9, 2, 7}\`, la fonction retourne \`7\` (9 - 2).\n\n${note}`,
      given: (p) => [{ name: p.t, type: 'int[]', description: '' }], expect: () => [{ name: 'resultat', type: 'int' }],
      member: (p) => ({ call: `${p.f}(${p.t})`, result: 'int' }),
      starter: (p) => `// Écris ici la fonction ${p.f}.\n`,
      reference: (p) => `int ${p.f}(int[] ${p.t}) {\n    int max = ${p.t}[0];\n    int min = ${p.t}[0];\n    for (int ${p.i} = 1; ${p.i} < ${p.t}.length; ${p.i}++) {\n        if (${p.t}[${p.i}] > max) {\n            max = ${p.t}[${p.i}];\n        }\n        if (${p.t}[${p.i}] < min) {\n            min = ${p.t}[${p.i}];\n        }\n    }\n    return max - min;\n}`,
      mutants: (p) => [
        { id: 'min-moins-max', label: 'signe inversé', explanationFr: 'L\'écart est `max - min` (toujours positif ou nul), pas `min - max`.', code: `int ${p.f}(int[] ${p.t}) {\n    int max = ${p.t}[0];\n    int min = ${p.t}[0];\n    for (int ${p.i} = 1; ${p.i} < ${p.t}.length; ${p.i}++) {\n        if (${p.t}[${p.i}] > max) { max = ${p.t}[${p.i}]; }\n        if (${p.t}[${p.i}] < min) { min = ${p.t}[${p.i}]; }\n    }\n    return min - max;\n}` },
        { id: 'premier-et-dernier', label: 'dernier moins premier', explanationFr: 'Le maximum et le minimum ne sont pas forcément aux extrémités du tableau : parcours-le en entier.', code: `int ${p.f}(int[] ${p.t}) {\n    return ${p.t}[${p.t}.length - 1] - ${p.t}[0];\n}` },
        { id: 'max-seul', label: 'retourne seulement le maximum', explanationFr: 'Il faut aussi chercher le minimum et retourner la différence.', code: `int ${p.f}(int[] ${p.t}) {\n    int max = ${p.t}[0];\n    for (int ${p.i} = 1; ${p.i} < ${p.t}.length; ${p.i}++) {\n        if (${p.t}[${p.i}] > max) { max = ${p.t}[${p.i}]; }\n    }\n    return max;\n}` },
      ],
      tests: (p) => rows([p.t], [[[4, 9, 2, 7]], [[1, 2, 3]], [[5]], [[10, -3, 8]], [[-7, -2, -9]], [[6, 6, 6]], [[3, 1]]], 2, true),
      hints: (p) => ['Cherche le maximum et le minimum dans la même boucle, en partant du premier élément.', `Initialise \`max\` et \`min\` avec \`${p.t}[0]\`, puis compare chaque case. À la fin, \`return max - min;\`.`, `int max = ${p.t}[0]; int min = ${p.t}[0]; for (…) { if (${p.t}[${p.i}] > max) { max = ${p.t}[${p.i}]; } if (${p.t}[${p.i}] < min) { min = ${p.t}[${p.i}]; } } return max - min;`],
    },
    {
      id: 'doubles', label: 'retourner un nouveau tableau', difficulty: 3, estimatedMinutes: 9, params: params(['doubles', 'doubler', 'multipliesParDeux']),
      statement: (p) => `Écrire une fonction \`${p.f}\` qui prend en paramètre un tableau d'entiers \`${p.t}\` et retourne un **nouveau tableau** de même taille dont chaque case vaut le double de la case correspondante de \`${p.t}\`.\n\nExemple : pour \`{1, 5, 3}\`, la fonction retourne \`{2, 10, 6}\`.\n\n${note}`,
      given: (p) => [{ name: p.t, type: 'int[]', description: '' }], expect: () => [{ name: 'resultat', type: 'int[]' }],
      member: (p) => ({ call: `${p.f}(${p.t})`, result: 'int[]' }),
      starter: (p) => `// Écris ici la fonction ${p.f}.\n`,
      reference: (p) => `int[] ${p.f}(int[] ${p.t}) {\n    int[] res = new int[${p.t}.length];\n    for (int ${p.i} = 0; ${p.i} < ${p.t}.length; ${p.i}++) {\n        res[${p.i}] = 2 * ${p.t}[${p.i}];\n    }\n    return res;\n}`,
      mutants: (p) => [
        { id: 'trop-court', label: 'dernière case oubliée', explanationFr: 'Le tableau retourné doit avoir la même taille que `' + p.t + '` : la boucle va jusqu\'à `length - 1` **inclus**.', code: `int[] ${p.f}(int[] ${p.t}) {\n    int[] res = new int[${p.t}.length];\n    for (int ${p.i} = 0; ${p.i} < ${p.t}.length - 1; ${p.i}++) {\n        res[${p.i}] = 2 * ${p.t}[${p.i}];\n    }\n    return res;\n}` },
        { id: 'carre', label: 'le carré au lieu du double', explanationFr: 'On double (`2 * x`), on ne met pas au carré.', code: `int[] ${p.f}(int[] ${p.t}) {\n    int[] res = new int[${p.t}.length];\n    for (int ${p.i} = 0; ${p.i} < ${p.t}.length; ${p.i}++) {\n        res[${p.i}] = ${p.t}[${p.i}] * ${p.t}[${p.i}];\n    }\n    return res;\n}` },
        { id: 'renvoie-l-original', label: 'retourne le tableau d\'origine', explanationFr: 'La fonction doit construire et retourner un tableau avec les valeurs doublées.', code: `int[] ${p.f}(int[] ${p.t}) {\n    return ${p.t};\n}` },
      ],
      tests: (p) => rows([p.t], [[[1, 5, 3]], [[0, 0]], [[7]], [[-2, 4, -6]], [[10, 20, 30, 40]], [[1, 1, 1, 1, 1]]], 2, true),
      hints: (p) => ['Il faut créer un nouveau tableau de la même taille avec `new int[...]`, le remplir, puis le retourner.', `\`int[] res = new int[${p.t}.length];\` puis une boucle : \`res[${p.i}] = 2 * ${p.t}[${p.i}];\`.`, `int[] res = new int[${p.t}.length]; for (…) { res[${p.i}] = 2 * ${p.t}[${p.i}]; } return res;`],
    },
    {
      id: 'somme-liste', label: 'sommer une liste « 3-5-8 »', difficulty: 4, estimatedMinutes: 12, params: params(['sommeListe', 'totalListe', 'additionne']),
      statement: (p) => `Écrire une fonction \`${p.f}\` qui prend en paramètre une chaîne \`${p.t}\` contenant des entiers séparés par des tirets (par exemple \`"3-5-8"\`, au moins un nombre) et retourne leur **somme**.\n\nExemple : \`${p.f}("3-5-8")\` retourne \`16\`.\n\nOutil : \`int convertirEnEntier(String s)\` retourne l'entier représenté par la chaîne \`s\`. Indice : \`split("-")\` découpe la chaîne.\n\n${note}`,
      given: (p) => [{ name: p.t, type: 'String', description: '' }], expect: () => [{ name: 'resultat', type: 'int' }],
      tools: () => ['convertirEnEntier'],
      member: (p) => ({ call: `${p.f}(${p.t})`, result: 'int' }),
      starter: (p) => `// Écris ici la fonction ${p.f}.\n`,
      reference: (p) => `int ${p.f}(String ${p.t}) {\n    String[] morceaux = ${p.t}.split("-");\n    int somme = 0;\n    for (int ${p.i} = 0; ${p.i} < morceaux.length; ${p.i}++) {\n        somme = somme + convertirEnEntier(morceaux[${p.i}]);\n    }\n    return somme;\n}`,
      mutants: (p) => [
        { id: 'compte', label: 'compte les nombres au lieu de les sommer', explanationFr: 'Il faut **additionner** les valeurs, pas compter combien il y en a.', code: `int ${p.f}(String ${p.t}) {\n    String[] morceaux = ${p.t}.split("-");\n    return morceaux.length;\n}` },
        { id: 'sans-dernier', label: 'oublie le dernier nombre', explanationFr: 'La boucle doit aller jusqu\'à `morceaux.length - 1` **inclus**.', code: `int ${p.f}(String ${p.t}) {\n    String[] morceaux = ${p.t}.split("-");\n    int somme = 0;\n    for (int ${p.i} = 0; ${p.i} < morceaux.length - 1; ${p.i}++) {\n        somme = somme + convertirEnEntier(morceaux[${p.i}]);\n    }\n    return somme;\n}` },
        { id: 'concatene', label: 'ajoute les chiffres sans les convertir', explanationFr: 'Additionner des chaînes les met bout à bout : convertis chaque morceau avec `convertirEnEntier`.', code: `int ${p.f}(String ${p.t}) {\n    String[] morceaux = ${p.t}.split("-");\n    int somme = 0;\n    for (int ${p.i} = 0; ${p.i} < morceaux.length; ${p.i}++) {\n        somme = somme + morceaux[${p.i}].length();\n    }\n    return somme;\n}` },
      ],
      tests: (p) => rows([p.t], [['3-5-8'], ['10-20'], ['7'], ['1-1-1-1'], ['99-1-50'], ['12-0-4'], ['100']], 2, true),
      hints: (p) => ['Découpe la chaîne avec `split("-")` : tu obtiens un tableau de morceaux (des chaînes).', 'Parcours le tableau, convertis chaque morceau avec `convertirEnEntier` et cumule dans une somme.', `String[] morceaux = ${p.t}.split("-"); int somme = 0; for (…) { somme = somme + convertirEnEntier(morceaux[${p.i}]); } return somme;`],
    },
    {
      id: 'lire-somme', label: 'lire n entiers au clavier et les sommer', difficulty: 4, estimatedMinutes: 12, params: params(['lireSomme', 'saisirTotal', 'totalSaisi']),
      statement: (p) => `Écrire une fonction \`${p.f}\` **sans paramètre** qui lit d'abord un entier \`n\` (saisi par l'utilisateur), puis lit \`n\` autres entiers, et retourne leur **somme**.\n\nExemple de saisie : \`3\`, puis \`4 5 6\` : la fonction retourne \`15\`.\n\nOutil : \`int lireEntier()\` lit et retourne un entier saisi.\n\n${note}`,
      given: () => [], expect: () => [{ name: 'resultat', type: 'int' }],
      tools: () => ['lireEntier'],
      member: (p) => ({ call: `${p.f}()`, result: 'int' }),
      starter: (p) => `// Écris ici la fonction ${p.f} (aucun paramètre).\n`,
      reference: (p) => `int ${p.f}() {\n    int n = lireEntier();\n    int somme = 0;\n    for (int ${p.i} = 0; ${p.i} < n; ${p.i}++) {\n        somme = somme + lireEntier();\n    }\n    return somme;\n}`,
      mutants: (p) => [
        { id: 'oublie-n', label: 'ne lit pas n', explanationFr: 'La première saisie est le nombre de valeurs `n` : il faut la lire avant la boucle.', code: `int ${p.f}() {\n    int somme = 0;\n    for (int ${p.i} = 0; ${p.i} < 3; ${p.i}++) {\n        somme = somme + lireEntier();\n    }\n    return somme;\n}` },
        { id: 'lit-n-dans-la-somme', label: 'ajoute n à la somme', explanationFr: 'n est le nombre de valeurs à lire, pas une valeur à additionner.', code: `int ${p.f}() {\n    int n = lireEntier();\n    int somme = n;\n    for (int ${p.i} = 0; ${p.i} < n; ${p.i}++) {\n        somme = somme + lireEntier();\n    }\n    return somme;\n}` },
        { id: 'une-de-trop', label: 'lit une valeur de trop par tour', explanationFr: 'Chaque tour de boucle doit lire **une seule** valeur.', code: `int ${p.f}() {\n    int n = lireEntier();\n    int somme = 0;\n    for (int ${p.i} = 0; ${p.i} < n; ${p.i}++) {\n        lireEntier();\n        somme = somme + lireEntier();\n    }\n    return somme;\n}` },
      ],
      tests: () => [
        { vis: 'public', in: {}, lire: [3, 4, 5, 6] },
        { vis: 'public', in: {}, lire: [2, 10, -4] },
        { vis: 'hidden', in: {}, lire: [1, 7] },
        { vis: 'hidden', in: {}, lire: [5, 1, 1, 1, 1, 1] },
        { vis: 'hidden', in: {}, lire: [4, -3, 8, 0, 20] },
        { vis: 'edge', in: {}, lire: [0] },
      ],
      hints: (p) => ['La première valeur lue est le nombre de valeurs suivantes : lis-la d\'abord, dans une variable.', `Ensuite une boucle qui tourne \`n\` fois et lit une valeur à chaque tour (\`lireEntier()\`), qu'on ajoute à une somme.`, `int n = lireEntier(); int somme = 0; for (int ${p.i} = 0; ${p.i} < n; ${p.i}++) { somme = somme + lireEntier(); } return somme;`],
    },
  ],
};

export default family;
