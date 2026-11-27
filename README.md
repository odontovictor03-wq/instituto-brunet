# Instituto Brunet Odontologia — site

Site institucional de página única, em português do Brasil, com um dente em 3D que
se monta conforme a pessoa rola a tela.

## Como rodar

Precisa de Node.js 20+ (recomendado: [nvm](https://github.com/nvm-sh/nvm)).

```sh
npm install        # ou: bun install
npm run dev        # abre o site local; a URL aparece no terminal
```

Outros comandos:

```sh
npm run build      # gera a versão final em dist/
npm run preview    # roda a versão final localmente
npm run test       # roda os testes (vitest)
npm run lint       # verifica o código (eslint)
npm run format     # organiza o código (prettier)
```

## Onde mexer

| Quero mudar... | Arquivo |
| --- | --- |
| Textos, nomes da equipe, CROs, endereço | `src/content/site.ts` |
| Ordem e conteúdo das seções da página | `src/routes/index.tsx` |
| Cabeçalho fixo (logo IB, menu, botão) | `src/components/SiteHeader.tsx` |
| Dente que se monta com a rolagem | `src/components/ToothHero.tsx` |
| Cores, fontes, animações | `src/styles.css` |
| Fotos | `src/assets/` |

Todos os textos do site estão em `src/content/site.ts`, um arquivo só. Para trocar
uma frase, é ali.

Para colocar a foto de outro profissional, salve o arquivo em `src/assets/` e
atualize a linha correspondente em `equipe` dentro de `src/content/site.ts`.

## Fotos

As fotos ficam em `src/assets/`:

- `dente-base.jpg` e `dente-camada.png` — as duas camadas do dente 3D
- `profissional-1.webp` a `profissional-5.jpeg` — as fotos da equipe
- `clinica-recepcao.jpg` — a recepção da clínica, na seção de contato

## Estrutura

```
src/
  assets/       fotos do site
  components/   cabeçalho, dente animado, efeitos de entrada
  content/      site.ts — todos os textos
  routes/       index.tsx (a página) e __root.tsx (o shell)
  styles.css    cores, fontes e animações
  test/         testes
public/         favicon e robots.txt
```

O projeto usa TanStack Start (React + TypeScript), Tailwind CSS v4 e Vite.

## Colocar no GitHub

```sh
git init
git add .
git commit -m "Site Instituto Brunet"
```

Depois crie um repositório no GitHub e envie:

```sh
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git branch -M main
git push -u origin main
```

O arquivo `.gitignore` já deixa de fora `node_modules` e a pasta `dist`.

## Ajustes ainda pendentes

- WhatsApp, Instagram e especialidade de cada profissional (os campos estão vazios
  em `src/content/site.ts`)
- CRO da Dra. Milenna Brunet
- Foto da fachada da clínica
