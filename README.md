# Alpinista

Jogo de escalada em seis fases, com visual de bordado. Funciona no navegador do celular e do computador.

![Tela de abertura](capa.jpg)

## Como jogar

Toque num apoio perto dela para subir. Os braços não podem cruzar: para trocar de mão, toque no apoio que ela já segura e junte as duas. Os platôs devolvem o fôlego.

1. Base verde
2. Encosta mista
3. Mata na rocha
4. Só rocha
5. Neve e gelo
6. Nuvens e cume

Cada fase tem 20 caminhos, sorteados a cada escalada. O tempo total é a soma do melhor tempo de cada fase, e o placar guarda os dez melhores.

## Rodar no computador

Não há nada para instalar ou compilar. Na pasta do projeto:

```
python3 -m http.server
```

Depois abra http://localhost:8000.

## Placar de todos

O jogo roda no Cloudflare Pages (sem comando de build, pasta de saída `/`). O placar usa um banco D1 ligado ao projeto com o nome `DB`; a tabela é criada sozinha no primeiro acesso. Sem o banco, o jogo guarda o placar no próprio aparelho.

Para apagar um nome, no console do banco: `DELETE FROM placar WHERE nome = 'nome aqui';`

## Arquivos

- `functions/api/placar.js`: recebe e devolve os tempos
- `functions/_filtro.js`: palavras bloqueadas nos nomes
- `index.html`: o jogo inteiro (canvas e JavaScript puro)
- `*.webp`: céus, paredões, trilha e logo já bordados
- `arte/`: código que desenha essas imagens (`python3 mk.py && python3 bake.py nome`; precisa de Playwright, Pillow e Chrome)

## Fontes

Barlow Condensed (The Barlow Project Authors) e Anton (The Anton Project Authors).
