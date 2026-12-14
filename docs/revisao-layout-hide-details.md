# Revisão de Layout — `hideDetails` global

Checklist dos pontos visuais afetados pela configuração `global: { hideDetails: true }` em `src/plugins/vuetify.js`. Marque cada item à medida que for conferido ou corrigido.

## Contexto

Todo campo do Vuetify (`v-text-field`, `v-autocomplete`, `v-select`, `v-switch`, `v-file-input`, `v-radio-group` etc.) reserva, abaixo da caixa, uma área para mensagens de validação e dicas (`.v-input__details`), com `min-height: 22px` e `padding-top: 6px`. Essa área ocupa espaço mesmo vazia.

A aplicação não usa essa área (não há `rules`, `hint`, `counter` nem `error-messages` em nenhum campo), então ela foi escondida globalmente. Nenhum conteúdo foi perdido: a mudança afeta **apenas o espaçamento**. Onde a separação entre campos dependia desses 22px, os campos ficaram mais próximos ou colados.

- Para reexibir a área em um campo específico: `:hide-details="false"`.
- Espaçamento de referência após a mudança: **8px** entre linhas (`v-row dense` e `df-grid`).

---

## 1. Campos colados — `df-grid` empilhado

O `df-grid` tem `grid-row-gap: 8px` apenas **dentro** de um mesmo grid. Entre um `df-grid` e o seguinte não existe margem (exceto com a prop `spaced`). A separação vinha da área de mensagens.

**Correção prevista:** substituir `df-grid` pelo grid do Vuetify (`v-row dense` + `v-col`), por etapas.

### Formulários

- [x] `src/pages/statement/bank/BankForm.vue`
- [x] `src/pages/statement/statement/StatementForm.vue`
- [x] `src/pages/statement/statementPattern/StatementPatternForm.vue`
- [x] `src/pages/statement/statementType/StatementTypeForm.vue`
- [x] `src/pages/supermarket/brand/BrandForm.vue`
- [x] `src/pages/supermarket/measurementUnit/MeasurementUnitForm.vue`
- [x] `src/pages/supermarket/product/ProductForm.vue` (trecho com `df-grid`)
- [x] `src/pages/supermarket/productCategory/ProductCategoryForm.vue`
- [x] `src/pages/supermarket/productProperty/ProductPropertyForm.vue`
- [x] `src/pages/transaction/account/AccountForm.vue`
- [x] `src/pages/transaction/location/LocationForm.vue`
- [x] `src/pages/transaction/objective/ObjectiveForm.vue`
- [x] `src/pages/transaction/paymentMethod/PaymentMethodForm.vue`

### Filtros e resultados

- [x] `src/pages/transaction/objective/Objective.vue` — filtros Source Account / Location / Description
- [x] `src/pages/transaction/objective/ObjectiveResult.vue`
- [x] `src/pages/transaction/summary/Summary.vue` — Period Range e blocos dentro dos cards

### Outros arquivos que ainda usam `df-grid`

Não estavam na análise original; migrar para concluir a remoção do `df-grid`.

- [x] `src/components/df-input/InputPeriod.vue` — removido (componente não utilizado)
- [x] `src/pages/statement/statement/Statement.vue` — filtros abaixo do período
- [x] `src/pages/statement/statement/StatementResult.vue`
- [x] `src/pages/supermarket/productCompany/ProductCompanyTaxCouponForm.vue`
- [x] `src/pages/supermarket/Supermarket.vue`
- [x] `src/pages/vehicle/Vehicle.vue`
- [x] `src/pages/wishList/WishList.vue`

- [x] `src/components/grid/Grid.vue` — removido após a migração de todos os arquivos (nenhum uso restante de `df-grid` nem das suas classes CSS)

### Padrão adotado na migração

- Um único `<v-row dense>` por bloco de campos, cada campo em um `<v-col>`.
- Largura: `cols="12"` (linha inteira); campos lado a lado em telas maiores com `cols="12" md="6"` (2 por linha), `md="4"` (3) ou `md="3"` (4). Pares que devem ficar sempre lado a lado: `cols="6"`.
- Equivalências do `df-grid`: `auto-*` → colunas por breakpoint (`md`); `fixed-2` → `cols="6"`; `frac-15` (20/80) → `cols="3" md="2"` + `cols="9" md="10"`.
- Campos condicionais agrupados com `<template v-if>` (nunca `<span>`/`<div>` entre `v-row` e `v-col`).
- Botões que ocupavam uma célula do `df-grid`: `block` (e `height="56"` quando alinhados a campos).
- Conteúdo logo abaixo de um `v-row dense` (botões, tabelas): `class="mb-1"` no `v-row` para manter 8px.
- Remover o import e o registro de `DfGrid` do componente; marcar o item neste checklist.

---

## 2. Espaço reduzido — formulários com `v-row dense`

O espaço entre linhas caiu de ~30px (8px do grid + 22px da área de mensagens) para 8px. Os campos não ficam colados; conferir se o resultado está de acordo.

- [x] `src/pages/supermarket/company/CompanyForm.vue` — conferir também o alinhamento do switch "Inactive" com o campo "Fantasy Name"
- [x] `src/pages/supermarket/productCompany/ProductCompanyForm.vue` — linha de campos acima da tabela de produtos (adicionado `mb-1` no `v-row`: os campos encostavam no "Filter products")
- [x] `src/pages/supermarket/product/ProductForm.vue` — trecho em `v-row` e alinhamento dos switches "Favorite", "Show Info" e "Show Label"

---

## 3. Campos sem grid dentro de um card

O espaço removido ficava entre os campos e/ou entre o último campo e os botões do card.

- [x] `src/pages/user/User.vue` — login: E-mail e Password em sequência, sem grid; **provavelmente colados** (campos colocados em `v-row dense` + `v-col`: 8px entre eles)
- [x] `src/pages/supermarket/productCompany/ProductCompanyTaxCouponForm.vue` — `v-file-input` mais próximo dos botões Confirm/Clear/Close (sem alteração: mesmo espaçamento dos demais formulários em diálogo)
- [x] `src/pages/statement/statement/StatementForm.vue` — campos StatementType e Statement File na abertura do extrato

---

## 4. Menu lateral

- [x] `src/pages/structure/StructureHeader.vue` — autocompletes "Theme" e "Dark Theme" empilhados em um `v-list-item`; **provavelmente colados** (campos colocados em `v-row dense` + `v-col`: 8px entre eles)

---

## 5. Casos específicos

- [x] `src/pages/transaction/objective/ObjectiveForm.vue` — `v-file-input` do cupom fiscal (`show-size` + ícone de importar no `append`): conferir alinhamento do ícone (sem alteração: o `append` fica na linha do campo, não na área de mensagens; o `show-size` mostra o tamanho junto ao nome do arquivo, dentro do campo)
- [x] `src/pages/statement/statement/StatementForm.vue` — `v-radio-group` que envolve a tabela de parcelas: a tabela termina mais perto do conteúdo seguinte (sem alteração: a tabela fica dentro de um `v-card-text`, cujo padding de 16px mantém a separação)
- [x] Componentes `df-*` que usam campos do Vuetify internamente — herdam o comportamento em todas as telas onde são usados (sem alteração: cada componente tem um único campo e todos os usos estão dentro de `v-col`):
  - [x] `src/components/df-input/InputDate.vue`
  - [x] `src/components/df-input/InputFilter.vue`
  - [x] `src/components/df-input/InputMask.vue`
  - [x] `src/components/df-input/InputMoney.vue`
  - [x] `src/components/df-input/InputPeriod.vue` — removido (componente não utilizado)
  - [x] `src/components/df-autocomplete/AutocompleteAccount.vue`

---

## Não afetados

Já usavam `hide-details` antes da mudança (o atributo foi removido por ter se tornado redundante):

- Campos "Filter" das páginas Result (`*Result.vue`)
- Campo "Filter products" do `ProductCompanyForm.vue`
- `src/components/df-period/Period.vue`
- Seletor "Items per page" do rodapé das tabelas (escondido pelo próprio Vuetify)
