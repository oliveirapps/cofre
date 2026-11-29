const dict = {
  'welcome_to_cofre': ['Welcome to Cofre', 'Bem vindo ao Cofre'],
  'welcome_to_cofre_desc': ['Here, you can save passwords for apps and websites in a secure and straightforward way.', 'Aqui você pode guardar senhas de aplicativos e sites de forma segura e descomplicada.'],
}

const defaultLang = 'en-US'
const langMap = {
  [defaultLang]: 0,
  'pt-BR': 1,
} as const

type Languages = keyof typeof langMap
type DictionaryKey = keyof typeof dict

const lang = typeof langMap[navigator.language as Languages] === 'number'
  ? langMap[navigator.language as Languages]
  : langMap[defaultLang]

export function t(key: DictionaryKey) {
  return dict[key][lang]
}
