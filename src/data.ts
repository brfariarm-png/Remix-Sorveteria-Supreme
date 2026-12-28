/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, ToppingOption, FlavorOption, StoreSettings, CUP_PRICES } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'acai-supreme',
    name: 'Açaí Gourmet Supreme',
    description: 'Escolha o tamanho da sua vontade, temos 4 tamanhos e em todos com cortesia leite condensado, leite em po, banana, morango e granola. O melhor acai preparado com ingredientes selecionados e de boa qualidade.',
    price: 21.00,
    category: 'acai',
    image: '/src/assets/images/acai_gourmet_bowl_1795018444560.jpg',
    tags: ['Mais Vendido', 'Recomendado', 'Customizável'],
    popular: true,
    customizable: true
  },
  {
    id: 'milkshake-gourmet-supreme',
    name: 'Milkshake Gourmet Supreme',
    description: 'Milkshake irresistivelmente cremoso. Escolha 1 sabor de sorvete, se preferir selecione seu adicional favorito para deixar seu milkshake ainda mais saboroso',
    price: 20.90,
    category: 'milkshake',
    image: '/src/assets/images/milkshake_supreme_1795018446647.jpg',
    tags: ['Gourmet', 'Novidade', 'Customizável'],
    customizable: true
  },
  {
    id: 'acai-sensacao',
    name: 'Linha Brownie',
    description: 'Deliciosa combinação da nossa Linha Brownie! Açaí intercalado with sorvete de baunilha cremoso, pedaços de brownie artesanal, pedaços de morango fresco, gotas de chocolate e calda de morango.',
    price: 22.90,
    category: 'acai',
    image: '/assets/images/supreme_acai_cup_1781179584520.jpg',
    tags: ['Linha Brownie', 'Novidade', 'Customizável'],
    customizable: true
  },
  {
    id: 'copo-banoffee',
    name: 'Copo Banoffee',
    description: 'Deliciosa combinação de banana fresca fatiada, doce de leite artesanal cremoso, chantilly e farofa crocante de biscoito.',
    price: 20.00,
    category: 'copos_especiais',
    image: '/assets/images/supreme_acai_cup_1781179584520.jpg',
    tags: ['Especial', 'Tamanho Único'],
    popular: true,
    customizable: true,
    sizeMode: 'single',
    singleSizeLabel: '400ml',
    singleSizePrice: 20.00
  },
  {
    id: 'milkshake-nutella',
    name: 'Milkshake Supreme Nutella',
    description: 'Milkshake ultra cremoso de baunilha e chocolate belga batido com muita Nutella original, servido com taça decorada de chocolate e chantilly.',
    price: 23.90,
    category: 'milkshake_especiais',
    image: '/assets/images/supreme_acai_cup_1781179584520.jpg',
    popular: true,
    tags: ['Favorito']
  },
  {
    id: 'milkshake-ovomaltine',
    name: 'Milkshake Ovomaltine Crocante',
    description: 'Sorvete de chocolate cremoso batido com calda de caramelo e abundante Ovomaltine crocante, finalizado com calda de chocolate belga nas laterais.',
    price: 21.90,
    category: 'milkshake_especiais',
    image: '/assets/images/supreme_acai_cup_1781179584520.jpg'
  }
];

export const FLAVOR_OPTIONS: FlavorOption[] = [
  { id: 'acai-puro-organico', name: 'Açaí', color: '#311042', secondaryColor: '#1d052a', category: 'acai', description: 'Delicioso açaí natural, rico em antioxidantes.' },
  { id: 'cupuacu', name: 'Cupuaçu', color: '#fbf8eb', secondaryColor: '#ebd7a0', category: 'acai', description: 'Creme de cupuaçu silvestre super cremoso e azedinho.' },
  { id: 'chocolate', name: 'Chocolate', color: '#3d251d', secondaryColor: '#1c0f0a', category: 'sorvete', description: 'Chocolate cremoso e irresistível.' },
  { id: 'ninho-trufado', name: 'Ninho Trufado', color: '#fbf7e6', secondaryColor: '#cfb159', category: 'sorvete', description: 'Sorvete cremoso de leite em pó com fios de trufa branca.' },
  { id: 'iogurte-frutas-vermelhas', name: 'Iogurte com Frutas Vermelhas', color: '#ffedf0', secondaryColor: '#bd3c51', category: 'sorvete', description: 'Iogurte leve e refrescante com mesclas de blueberry, amora e morango.' },
  { id: 'baunilha', name: 'Baunilha', color: '#fffbdf', secondaryColor: '#eae1ad', category: 'sorvete', description: 'Clássico de baunilha super aromático e cremoso.' },
  { id: 'morango', name: 'Morango', color: '#e03a55', secondaryColor: '#961126', category: 'sorvete', description: 'Sorvete refrescante feito com polpa e pedaços de morango.' },
  { id: 'morango-nutella', name: 'Morango com Nutella', color: '#bf1f3f', secondaryColor: '#451a02', category: 'sorvete', description: 'O match perfeito de morango fresco com creme de avelã Nutella.' },
  { id: 'banana-nutella', name: 'Banana com Nutella', color: '#faecc0', secondaryColor: '#451a02', category: 'sorvete', description: 'A deliciosa e consagrada combinação de banana suave com creme de avelã.' },
  { id: 'maracuja', name: 'Maracujá', color: '#ebd047', secondaryColor: '#a18814', category: 'sorvete', description: 'Sabor tropical agradavelmente azedo e cremoso como mousse.' },
  { id: 'maracuja-trufado', name: 'Maracujá Trufado', color: '#f2dc5d', secondaryColor: '#5e4f0c', category: 'sorvete', description: 'Creme de maracujá silvestre com mesclas de chocolate trufado.' }
];

export const TOPPING_OPTIONS: ToppingOption[] = [
  // Cortesias Inclusas (Grátis!)
  { id: 'gratis-leite-cond', name: 'Leite Condensado (Cortesia)', price: 0.00, category: 'calda' },
  { id: 'gratis-leite-po', name: 'Leite em Pó (Cortesia)', price: 0.00, category: 'crocante' },
  { id: 'gratis-banana', name: 'Banana Fatiada (Cortesia)', price: 0.00, category: 'fruta' },
  { id: 'gratis-morango', name: 'Morango Picado (Cortesia)', price: 0.00, category: 'fruta' },
  { id: 'gratis-granola', name: 'Granola Crocante (Cortesia)', price: 0.00, category: 'crocante' },

  // Adicionais Extra (Pados)
  { id: 'calda-morango-gratis', name: 'Calda de Morango', price: 0.00, category: 'calda' },
  { id: 'calda-caramelo-gratis', name: 'Calda de Caramelo', price: 0.00, category: 'calda' },
  { id: 'calda-frutas-vermelhas-gratis', name: 'Calda de Frutas Vermelhas', price: 0.00, category: 'calda' },
  { id: 'nutella', name: 'Nutella', price: 7.00, category: 'creme' },
  { id: 'copo-trufado-nutella', name: 'Copo Trufado com Nutella', price: 8.00, category: 'creme' },
  { id: 'calda-choco-leite', name: 'Calda Chocolate ao Leite', price: 7.00, category: 'calda' },
  { id: 'brownie', name: 'Brownie', price: 10.00, category: 'crocante' },
  { id: 'chantilly', name: 'Chantilly', price: 6.00, category: 'creme' },
  { id: 'ovomaltine', name: 'Ovomaltine', price: 4.00, category: 'crocante' },
  { id: 'amendoim-moido', name: 'Amendoim Moído', price: 4.00, category: 'crocante' },
  { id: 'pacoca', name: 'Paçoca', price: 4.00, category: 'crocante' },
  { id: 'cereja', name: 'Cereja em Calda', price: 7.00, category: 'crocante' },
  { id: 'dobro-morango', name: 'Dobro de Morango', price: 6.00, category: 'fruta' },
  { id: 'dobro-banana', name: 'Dobro de Banana', price: 4.00, category: 'fruta' },
  { id: 'canudo-waffle', name: 'Canudo de Waffle', price: 4.00, category: 'crocante' },
  { id: 'disquete', name: 'Disquete', price: 4.00, category: 'crocante' }
];

export const DETAILED_DELIVERY_FEES = [
  { neighborhood: 'Central Park Monte Mor', fee: 7.00, cepStart: '13190-300', cepEnd: '13190-364' },
  { neighborhood: 'Jardim Central Park Monte Mor II', fee: 7.00, cepStart: '13190-370', cepEnd: '13190-376' },
  { neighborhood: 'Centro', fee: 5.00, cepStart: '13190-001', cepEnd: '13190-970' },
  { neighborhood: 'Cidade Jardim', fee: 5.00, cepStart: '13190-580', cepEnd: '13190-598' },
  { neighborhood: 'Conjunto Habitacional Antônia Bueno Carneiro', fee: 5.00, cepStart: '13190-200', cepEnd: '13190-210' },
  { neighborhood: 'Conjunto Habitacional Maria Aparecida Barreto Giatti', fee: 5.00, cepStart: '13190-500', cepEnd: '13190-526' },
  { neighborhood: 'Jardim Capuavinha', fee: 5.00, cepStart: '13193-500', cepEnd: '13193-522' },
  { neighborhood: 'Jardim Chapadão', fee: 5.00, cepStart: '13193-580', cepEnd: '13193-582' },
  { neighborhood: 'Jardim Chapéu do Sol', fee: 5.00, cepStart: '13193-220', cepEnd: '13193-229' },
  { neighborhood: 'Jardim Engenho', fee: 5.00, cepStart: '13196-000', cepEnd: '13196-020' },
  { neighborhood: 'Jardim Filietaz', fee: 5.00, cepStart: '13190-600', cepEnd: '13190-600' },
  { neighborhood: 'Jardim Fortuna', fee: 5.00, cepStart: '13193-200', cepEnd: '13193-214' },
  { neighborhood: 'Jardim Guanabara', fee: 5.00, cepStart: '13190-650', cepEnd: '13190-664' },
  { neighborhood: 'Jardim Nossa Senhora de Fátima', fee: 5.00, cepStart: '13190-180', cepEnd: '13190-190' },
  { neighborhood: 'Jardim Panorama', fee: 5.00, cepStart: '13196-050', cepEnd: '13196-084' },
  { neighborhood: 'Jardim Planalto', fee: 5.00, cepStart: '13190-800', cepEnd: '13190-820' },
  { neighborhood: 'Jardim Progresso', fee: 5.00, cepStart: '13193-550', cepEnd: '13193-570' },
  { neighborhood: 'Jardim Santa Cândida', fee: 5.00, cepStart: '13190-850', cepEnd: '13190-860' },
  { neighborhood: 'Jardim Santa Izabel', fee: 5.00, cepStart: '13193-040', cepEnd: '13193-052' },
  { neighborhood: 'Jardim Santo Antônio', fee: 5.00, cepStart: '13190-170', cepEnd: '13190-176' },
  { neighborhood: 'Jardim São Bom Jesus', fee: 5.00, cepStart: '13193-030', cepEnd: '13193-038' },
  { neighborhood: 'Jardim São Jorge', fee: 5.00, cepStart: '13193-000', cepEnd: '13193-012' },
  { neighborhood: 'Jardim São José', fee: 5.00, cepStart: '13190-150', cepEnd: '13190-160' },
  { neighborhood: 'Jardim Vista Alegre', fee: 5.00, cepStart: '13193-170', cepEnd: '13193-194' },
  { neighborhood: 'Jardim Vitória', fee: 5.00, cepStart: '13190-530', cepEnd: '13190-572' },
  { neighborhood: 'Nelson Wolk', fee: 5.00, cepStart: '13190-230', cepEnd: '13190-234' },
  { neighborhood: 'Parque Imperial', fee: 5.00, cepStart: '13193-060', cepEnd: '13193-074' },
  { neighborhood: 'Parque Residencial Figueira', fee: 5.00, cepStart: '13193-150', cepEnd: '13193-166' },
  { neighborhood: 'Parque Residencial Figueira II', fee: 5.00, cepStart: '13193-080', cepEnd: '13193-089' },
  { neighborhood: 'Parque Residencial Figueira III', fee: 5.00, cepStart: '13193-110', cepEnd: '13193-114' },
  { neighborhood: 'Quinhões da Boa Esperança', fee: 5.00, cepStart: '13190-240', cepEnd: '13190-284' },
  { neighborhood: 'Vila Faride Calil', fee: 5.00, cepStart: '13190-890', cepEnd: '13190-896' },
  { neighborhood: 'Vila Magal', fee: 5.00, cepStart: '13193-090', cepEnd: '13193-104' }
];

// Helper to calculate total for a custom cup base size
export const getCustomCupBasePrice = (
  size: '300ml' | '400ml' | '500ml' | '700ml',
  customPrices?: StoreSettings['cupPrices']
): number => {
  if (customPrices && customPrices[size] !== undefined && customPrices[size] !== null) {
    const rawVal = customPrices[size];
    if (String(rawVal).trim() !== '') {
      const val = Number(rawVal);
      if (!isNaN(val)) return val;
    }
  }
  return CUP_PRICES[size] || 18;
};

export const STORE_CONFIG = {
  name: "Sorveteria Gourmet Supreme",
  shortName: "SUPREME Gourmet",
  city: "Monte Mor",
  address: "Rua Chequer Assis, 195 - ao lado do extra supermercado - Monte Mor/SP",
  phone: "(19) 97411-8672",
  email: "contato@sorveteriasupreme.com.br",
  instagram: "@sorveteria.supreme",
  customDomain: "sorveteriasupreme.com.br"
};
