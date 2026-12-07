import type { FamilyDefinition, Rng } from '@/types/bank';
import { rows } from './kit';

interface S { f: string; g: string; x: string; y: string }
const params = (fs: string[], gs: string[] = ['carre', 'auCarre', 'carreDe']) => (rng: Rng): S => ({ f: rng.pick(fs), g: rng.pick(gs), x: rng.pick(['x', 'a', 'v']), y: rng.pick(['y', 'b', 'w']) });
const note = 'La fonction peut être écrite avec ou sans `static`. Les variables fournies sont les **paramètres** de la fonction : tu n\'as pas à les déclarer.';

const family: FamilyDefinition<S> = {
  id: 'fnDef', title: 'Définir une fonction', notions: { primary: 'N23-fonctions-definition', secondary: ['N03-appels-fonctions', 'N04-if-else'] }, kind: 'members',
  variants: [
    {
      id: 'ttc', label: 'prix toutes taxes comprises', difficulty: 1, estimatedMinutes: 4, params: params(['prixTTC', 'avecTaxe', 'toutTaxeComprise']),
      statement: (p) => `Écrire une fonction \`${p.f}\` qui prend en paramètre un réel \`${p.x}\` (un prix hors taxe) et retourne le prix toutes taxes comprises, avec une TVA de 20 % (c'est-à-dire \`${p.x}\` multiplié par 1,2).\n\nExemple : \`${p.f}(100.0)\` retourne \`120.0\`.\n\n${note}`,
      given: (p) => [{ name: p.x, type: 'double', description: '' }], expect: () => [{ name: 'resultat', type: 'double' }],
      member: (p) => ({ call: `${p.f}(${p.x})`, result: 'double' }),
      starter: (p) => `// Écris ici la fonction ${p.f}.\n`,
      reference: (p) => `double ${p.f}(double ${p.x}) {\n    return ${p.x} * 1.2;\n}`,
      mutants: (p) => [
        { id: 'ajoute-0-2', label: 'ajoute 0,2 au lieu de 20 %', explanationFr: 'Une TVA de 20 % se calcule en **multipliant** le prix par 1,2, pas en ajoutant 0,2.', code: `double ${p.f}(double ${p.x}) {\n    return ${p.x} + 0.2;\n}` },
        { id: 'seulement-la-taxe', label: 'retourne seulement la taxe', explanationFr: 'La fonction doit retourner le prix **avec** la taxe, pas la taxe seule.', code: `double ${p.f}(double ${p.x}) {\n    return ${p.x} * 0.2;\n}` },
        { id: 'oublie-return', label: 'affiche mais ne retourne pas', explanationFr: 'Le résultat d\'une fonction se donne avec `return`.', code: `double ${p.f}(double ${p.x}) {\n    double r = ${p.x} * 1.2;\n    return 0;\n}` },
      ],
      tests: (p) => rows([p.x], [[100.0], [50.0], [0.0], [10.5], [200.0], [1.0], [80.0]], 2, true),
      hints: (p) => ['Une fonction a un type de retour (ici un réel : `double`), un nom, des paramètres entre parenthèses et un `return`.', `Le prix TTC vaut \`${p.x} * 1.2\`. Le paramètre s'appelle \`${p.x}\` : utilise-le directement.`, `double ${p.f}(double ${p.x}) { return ${p.x} * 1.2; }`],
    },
    {
      id: 'signe', label: 'le signe d\'un entier', difficulty: 2, estimatedMinutes: 7, params: params(['signe', 'nature', 'categorie']),
      statement: (p) => `Écrire une fonction \`${p.f}\` qui prend en paramètre un entier \`${p.x}\` et retourne une chaîne : \`"positif"\` si \`${p.x}\` est strictement positif, \`"negatif"\` s'il est strictement négatif, \`"nul"\` s'il vaut 0.\n\n${note}`,
      given: (p) => [{ name: p.x, type: 'int', description: '' }], expect: () => [{ name: 'resultat', type: 'String' }],
      member: (p) => ({ call: `${p.f}(${p.x})`, result: 'String' }),
      starter: (p) => `// Écris ici la fonction ${p.f}.\n`,
      reference: (p) => `String ${p.f}(int ${p.x}) {\n    if (${p.x} > 0) {\n        return "positif";\n    } else if (${p.x} < 0) {\n        return "negatif";\n    } else {\n        return "nul";\n    }\n}`,
      mutants: (p) => [
        { id: 'zero-positif', label: 'zéro considéré comme positif', explanationFr: 'Zéro n\'est ni positif ni négatif : il faut un cas à part, `"nul"`.', code: `String ${p.f}(int ${p.x}) {\n    if (${p.x} >= 0) {\n        return "positif";\n    } else {\n        return "negatif";\n    }\n}` },
        { id: 'zero-negatif', label: 'zéro considéré comme négatif', explanationFr: 'Zéro doit donner `"nul"`.', code: `String ${p.f}(int ${p.x}) {\n    if (${p.x} > 0) {\n        return "positif";\n    } else {\n        return "negatif";\n    }\n}` },
        { id: 'sans-accent-inverse', label: 'positif et négatif inversés', explanationFr: 'Relis les conditions : `> 0` donne `"positif"`.', code: `String ${p.f}(int ${p.x}) {\n    if (${p.x} > 0) {\n        return "negatif";\n    } else if (${p.x} < 0) {\n        return "positif";\n    } else {\n        return "nul";\n    }\n}` },
      ],
      tests: (p) => rows([p.x], [[5], [-3], [0], [1], [-1], [100], [-250]], 3, true),
      hints: (p) => ['Il y a trois cas : une cascade `if / else if / else` convient, avec un `return` dans chacun.', `Teste \`${p.x} > 0\`, puis \`${p.x} < 0\`, et le reste (zéro) dans le dernier \`else\`.`, `if (${p.x} > 0) { return "positif"; } else if (${p.x} < 0) { return "negatif"; } else { return "nul"; }`],
    },
    {
      id: 'affiche', label: 'une procédure qui affiche', difficulty: 2, estimatedMinutes: 6, params: params(['saluer', 'dire', 'accueillir']),
      statement: (p) => `Écrire une **procédure** \`${p.f}\` qui prend en paramètre une chaîne \`${p.x}\` (un prénom) et affiche \`Bonjour, <prénom> !\` (avec un espace avant le point d'exclamation).\n\nExemple : \`${p.f}("Léa")\` affiche \`Bonjour, Léa !\`.\n\nUne procédure ne retourne rien (son type de retour est \`void\`).\n\n${note}`,
      given: (p) => [{ name: p.x, type: 'String', description: '' }], expect: () => [],
      tools: () => ['affiche'],
      member: (p) => ({ call: `${p.f}(${p.x})` }),
      starter: (p) => `// Écris ici la procédure ${p.f}.\n`,
      reference: (p) => `void ${p.f}(String ${p.x}) {\n    affiche("Bonjour, " + ${p.x} + " !");\n}`,
      mutants: (p) => [
        { id: 'sans-espace', label: 'pas d\'espace avant le point d\'exclamation', explanationFr: 'Le texte attendu est `Bonjour, <prénom> !` : il y a un espace avant `!`.', code: `void ${p.f}(String ${p.x}) {\n    affiche("Bonjour, " + ${p.x} + "!");\n}` },
        { id: 'sans-virgule', label: 'virgule oubliée', explanationFr: 'Le texte attendu contient une virgule après `Bonjour`.', code: `void ${p.f}(String ${p.x}) {\n    affiche("Bonjour " + ${p.x} + " !");\n}` },
        { id: 'nom-fixe', label: 'affiche toujours le même nom', explanationFr: 'Utilise le paramètre dans le message, pas un nom écrit en dur.', code: `void ${p.f}(String ${p.x}) {\n    affiche("Bonjour, Léa !");\n}` },
      ],
      tests: (p) => rows([p.x], [['Léa'], ['Max'], ['Jean-Paul'], ['A'], ['Sofia']], 2, true),
      hints: (p) => ['Une procédure a le type de retour `void` et ne contient pas de `return` avec une valeur : elle affiche avec `affiche(...)`.', `Assemble le message avec \`+\` : \`"Bonjour, " + ${p.x} + " !"\`.`, `void ${p.f}(String ${p.x}) { affiche("Bonjour, " + ${p.x} + " !"); }`],
    },
    {
      id: 'compose', label: 'une fonction qui en appelle une autre', difficulty: 3, estimatedMinutes: 10, params: params(['sommeCarres', 'normeCarree', 'hypotenuseCarree']),
      statement: (p) => `Écrire deux fonctions :\n\n- \`${p.g}\` qui prend un entier \`${p.x}\` et retourne son carré ;\n- \`${p.f}\` qui prend deux entiers \`${p.x}\` et \`${p.y}\` et retourne la somme de leurs carrés. **Elle doit utiliser la fonction \`${p.g}\`.**\n\nExemple : \`${p.f}(3, 4)\` retourne \`25\`.\n\n${note}`,
      given: (p) => [{ name: p.x, type: 'int', description: '' }, { name: p.y, type: 'int', description: '' }], expect: () => [{ name: 'resultat', type: 'int' }],
      member: (p) => ({ call: `${p.f}(${p.x}, ${p.y})`, result: 'int' }),
      starter: (p) => `// Écris ici la fonction ${p.g}, puis la fonction ${p.f}.\n`,
      reference: (p) => `int ${p.g}(int ${p.x}) {\n    return ${p.x} * ${p.x};\n}\nint ${p.f}(int ${p.x}, int ${p.y}) {\n    return ${p.g}(${p.x}) + ${p.g}(${p.y});\n}`,
      mutants: (p) => [
        { id: 'carre-de-la-somme', label: 'carré de la somme', explanationFr: 'On additionne les **carrés** : (a² + b²), pas (a + b)².', code: `int ${p.g}(int ${p.x}) {\n    return ${p.x} * ${p.x};\n}\nint ${p.f}(int ${p.x}, int ${p.y}) {\n    return ${p.g}(${p.x} + ${p.y});\n}` },
        { id: 'double-au-lieu-de-carre', label: 'double au lieu du carré', explanationFr: 'Le carré de x est `x * x`, pas `2 * x`.', code: `int ${p.g}(int ${p.x}) {\n    return 2 * ${p.x};\n}\nint ${p.f}(int ${p.x}, int ${p.y}) {\n    return ${p.g}(${p.x}) + ${p.g}(${p.y});\n}` },
        { id: 'oublie-un-terme', label: 'oublie le second carré', explanationFr: 'Il faut additionner le carré de `' + p.x + '` **et** celui de `' + p.y + '`.', code: `int ${p.g}(int ${p.x}) {\n    return ${p.x} * ${p.x};\n}\nint ${p.f}(int ${p.x}, int ${p.y}) {\n    return ${p.g}(${p.x}) + ${p.y};\n}` },
      ],
      tests: (p) => rows([p.x, p.y], [[3, 4], [1, 1], [0, 5], [-2, 3], [10, 10], [7, 0], [-5, -5]], 2, true),
      hints: (p) => [`Écris d'abord \`${p.g}\`, puis appelle-la deux fois dans \`${p.f}\`.`, `\`${p.f}\` retourne \`${p.g}(${p.x}) + ${p.g}(${p.y})\`.`, `int ${p.g}(int ${p.x}) { return ${p.x} * ${p.x}; }  int ${p.f}(int ${p.x}, int ${p.y}) { return ${p.g}(${p.x}) + ${p.g}(${p.y}); }`],
    },
  ],
};

export default family;
