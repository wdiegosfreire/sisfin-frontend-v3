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
- [ ] `src/pages/statement/statement/StatementForm.vue`
- [x] `src/pages/statement/statementPattern/StatementPatternForm.vue`
- [x] `src/pages/statement/statementType/StatementTypeForm.vue`
- [x] `src/pages/supermarket/brand/BrandForm.vue`
- [ ] `src/pages/supermarket/measurementUnit/MeasurementUnitForm.vue`
- [ ] `src/pages/supermarket/product/ProductForm.vue` (trecho com `df-grid`)
- [x] `src/pages/supermarket/productCategory/ProductCategoryForm.vue`
- [x] `src/pages/supermarket/productProperty/ProductPropertyForm.vue`
- [ ] `src/pages/transaction/account/AccountForm.vue`
- [x] `src/pages/transaction/location/LocationForm.vue`
- [ ] `src/pages/transaction/objective/ObjectiveForm.vue`
- [x] `src/pages/transaction/paymentMethod/PaymentMethodForm.vue`

### Filtros e resultados

- [ ] `src/pages/transaction/objective/Objective.vue` — filtros Source Account / Location / Description
- [ ] `src/pages/transaction/objective/ObjectiveResult.vue`
- [ ] `src/pages/transaction/summary/Summary.vue` — Period Range e blocos dentro dos cards

---

## 2. Espaço reduzido — formulários com `v-row dense`

O espaço entre linhas caiu de ~30px (8px do grid + 22px da área de mensagens) para 8px. Os campos não ficam colados; conferir se o resultado está de acordo.

- [ ] `src/pages/supermarket/company/CompanyForm.vue` — conferir também o alinhamento do switch "Inactive" com o campo "Fantasy Name"
- [ ] `src/pages/supermarket/productCompany/ProductCompanyForm.vue` — linha de campos acima da tabela de produtos
- [ ] `src/pages/supermarket/product/ProductForm.vue` — trecho em `v-row` e alinhamento dos switches "Favorite", "Show Info" e "Show Label"

---

## 3. Campos sem grid dentro de um card

O espaço removido ficava entre os campos e/ou entre o último campo e os botões do card.

- [ ] `src/pages/user/User.vue` — login: E-mail e Password em sequência, sem grid; **provavelmente colados**
- [ ] `src/pages/supermarket/productCompany/ProductCompanyTaxCouponForm.vue` — `v-file-input` mais próximo dos botões Confirm/Clear/Close
- [ ] `src/pages/statement/statement/StatementForm.vue` — campos StatementType e Statement File na abertura do extrato

---

## 4. Menu lateral

- [ ] `src/pages/structure/StructureHeader.vue` — autocompletes "Theme" e "Dark Theme" empilhados em um `v-list-item`; **provavelmente colados**

---

## 5. Casos específicos

- [ ] `src/pages/transaction/objective/ObjectiveForm.vue` — `v-file-input` do cupom fiscal (`show-size` + ícone de importar no `append`): conferir alinhamento do ícone
- [ ] `src/pages/statement/statement/StatementForm.vue` — `v-radio-group` que envolve a tabela de parcelas: a tabela termina mais perto do conteúdo seguinte
- [ ] Componentes `df-*` que usam campos do Vuetify internamente — herdam o comportamento em todas as telas onde são usados:
  - [ ] `src/components/df-input/InputDate.vue`
  - [ ] `src/components/df-input/InputFilter.vue`
  - [ ] `src/components/df-input/InputMask.vue`
  - [ ] `src/components/df-input/InputMoney.vue`
  - [ ] `src/components/df-input/InputPeriod.vue`
  - [ ] `src/components/df-autocomplete/AutocompleteAccount.vue`

---

## Não afetados

Já usavam `hide-details` antes da mudança (o atributo foi removido por ter se tornado redundante):

- Campos "Filter" das páginas Result (`*Result.vue`)
- Campo "Filter products" do `ProductCompanyForm.vue`
- `src/components/df-period/Period.vue`
- Seletor "Items per page" do rodapé das tabelas (escondido pelo próprio Vuetify)
