// Filtro de nomes do placar. Para bloquear mais uma palavra, acrescente-a a uma das listas,
// em minúsculas e sem acento.

// Bloqueadas em qualquer posição, mesmo coladas a outras letras ou separadas por espaços.
const EM_QUALQUER_LUGAR = `caralho buceta boceta merda foder fodase fodido fodida arrombad piroca xoxota xereca
punheta boquete siririca vagabunda estuprador estupro pedofil hitler nazista vadia desgracad cuzao
filhodaputa filhadaputa putaria retardad fuck asshole nigger nigga faggot pussy whore motherf`.split(/\s+/);

// Bloqueadas só como palavra inteira, porque aparecem dentro de nomes comuns (Yoshito, Cuca, deputado).
const PALAVRA_INTEIRA = `puta puto putinha cu otario otaria porra viado viadinho bicha sapatao traveco rola pica cacete bosta corno
corna crioulo crioula nazi penis vagina bitch shit cunt cock dick slut rape porn porno sexo sex kkk fdp vsf vtnc pqp tnc`.split(/\s+/);

// Nomes de verdade que a regra do plural pegaria.
const LIVRES = ['porras'];

const TROCA = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b', 9: 'g' };
// "putaaa" conta como "puta"; letras dobradas na palavra continuam exigindo duas ("Niger" passa).
const molde = p => p.replace(/(.)\1*/g, (r, c) => (r.length > 1 ? `${c}{${r.length},}` : `${c}+`));
const dentro = new RegExp(EM_QUALQUER_LUGAR.map(molde).join('|'));
const inteira = new RegExp(`^(?:${PALAVRA_INTEIRA.map(molde).join('|')})s*$`);

export const limpa = n => [...n.normalize('NFC').replace(/[^\p{L}\p{M}\p{N} .'-]/gu, '').replace(/\p{M}{3,}/gu, '')
  .replace(/\s+/g, ' ').trim()].slice(0, 16).join('').trim();

export function ofensivo(nome) {
  if ((nome.match(/\p{N}/gu) || []).length > 5) return true; // telefone e afins
  if (!/[\p{L}\p{N}]/u.test(nome)) return true;
  const base = nome.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
  for (const s of [base, base.replace(/[0-9]/g, d => TROCA[d] ?? d)]) {
    const partes = s.split(/[^\p{L}\p{N}]+/u).filter(Boolean), junto = partes.join('');
    if (dentro.test(junto) || partes.some(p => inteira.test(p) && !LIVRES.includes(p))) return true;
    if (partes.length > 1 && partes.every(p => p.length < 3) && inteira.test(junto)) return true; // "p u t a"
  }
  return false;
}
