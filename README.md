![Vem Quente](preview.jpg)

# Vem Quente

**Do logo ao software de um restaurante de quentinhas.**

Marca e sistema próprios. [Ver a página](https://arturgabriel153.github.io/Vem-Quente-Showcase/), [ver o portfólio](https://portifolio-pessoal-puce-chi.vercel.app).

## O problema

Restaurante pequeno recebe pedido por site, WhatsApp, iFood e balcão ao mesmo tempo. Cada canal grita num lugar e o custo do prato vira chute.

## A solução

Um quadro único para todos os pedidos, cozinha com a gramatura de cada prato, caixa, estoque e financeiro. Tudo com a mesma identidade que está na embalagem.

| 4 | 12 |
|:---:|:---:|
| canais num quadro só | páginas de manual da marca |

## Telas

Telas do próprio sistema, com dados fictícios.

<img src="imagens/02.jpg" alt="O sistema com a identidade da marca">

*O sistema com a identidade da marca*

<img src="imagens/03.jpg" alt="Pedidos e números do mês">

*Pedidos e números do mês*

<img src="imagens/04.jpg" alt="Site de pedidos">

*Site de pedidos*

<img src="imagens/05.jpg" alt="Uma marca, cinco formatos">

*Uma marca, cinco formatos*

<img src="imagens/06.jpg" alt="Embalagem e etiqueta">

*Embalagem e etiqueta*

<img src="imagens/07.jpg" alt="Manual da marca">

*Manual da marca*

## O que ele faz

- **Site de pedidos.** PWA com Pix e cartão.
- **Quadro único.** Pedido novo toca alarme, venha de onde vier.
- **Cozinha em gramas.** A montagem de cada quentinha na tela.
- **Integrações.** iFood e avisos automáticos no WhatsApp.
- **Caixa e estoque.** Fechamento guiado e custo por prato.
- **Identidade completa.** Logo, embalagem, manual e Instagram.

## O caminho

```mermaid
flowchart LR
    e0["Cliente pede"] --> e1
    e1["Pagamento"] --> e2
    e2["Cozinha monta"] --> e3
    e3["Entrega"] --> e4
    e4["Número do mês"]
```

## Decisões de projeto

### Peso na etiqueta

A promessa da marca é fatura confiável, então a gramatura aparece na embalagem e na tela da cozinha.

### Marca que virou interface

As cores saíram do prato: brasa, feijão, farinha e coentro. A tela usa as mesmas.

### Custo por prato

Cada ingrediente baixa do estoque pela ficha, e a margem aparece sem planilha.

## Tecnologias

React, Supabase, PostgreSQL, GSAP, PWA, Mercado Pago.

## Sobre este repositório

Aqui está só a página de apresentação, em HTML, CSS e JavaScript puro. Para ver no computador, abra o `index.html`. O código do sistema é privado, e nenhum dado mostrado é real.

Feito por [Artur Gabriel](https://portifolio-pessoal-puce-chi.vercel.app).
