// Imagens ilustrativas. Substitua pelos registros oficiais da Lira quando disponíveis:
// basta trocar os arquivos em src/assets e ajustar os textos alternativos abaixo.
import concerto from "@/assets/hero-concerto.webp";
import ensaio from "@/assets/ensaio.webp";
import regencia from "@/assets/regencia.webp";
import partitura from "@/assets/partitura.webp";
import aula from "@/assets/aula.webp";
import praca from "@/assets/praca.webp";
import metais from "@/assets/metais.webp";
import percussao from "@/assets/percussao.webp";
import madeiras from "@/assets/madeiras.webp";
import saxofones from "@/assets/saxofones.webp";
import instrumentosFoto from "@/assets/instrumentos.webp";
import plateia from "@/assets/plateia.webp";
import desfile from "@/assets/desfile.webp";
import jovens from "@/assets/jovens.webp";
import tuba from "@/assets/tuba.webp";
import acervo from "@/assets/acervo.webp";
import trompete from "@/assets/i-trompete.webp";
import violino from "@/assets/i-violino.webp";
import saxofone from "@/assets/i-saxofone.webp";
import clarinete from "@/assets/i-clarinete.webp";
import caixa from "@/assets/i-caixa.webp";
import lira from "@/assets/i-lira.webp";
import trombone from "@/assets/i-trombone.webp";

export type Foto = { src: string; alt: string };

export const fotos = {
  concerto: { src: concerto, alt: "Banda de música em concerto, com o regente de costas ao centro do palco" },
  ensaio: { src: ensaio, alt: "Músicos em semicírculo durante um ensaio" },
  regencia: { src: regencia, alt: "Mãos de um regente segurando a batuta diante da banda" },
  partitura: { src: partitura, alt: "Partitura sobre a estante, com instrumentos ao fundo" },
  aula: { src: aula, alt: "Professor orientando uma estudante de clarinete" },
  praca: { src: praca, alt: "Banda de música tocando no coreto de uma praça" },
  metais: { src: metais, alt: "Naipe de trompetes durante uma apresentação" },
  percussao: { src: percussao, alt: "Mãos com baquetas sobre uma caixa clara" },
  madeiras: { src: madeiras, alt: "Mãos tocando um clarinete" },
  saxofones: { src: saxofones, alt: "Naipe de saxofones em concerto" },
  instrumentos: { src: instrumentosFoto, alt: "Instrumentos de sopro apoiados em cadeiras na sala de ensaio" },
  plateia: { src: plateia, alt: "Público assistindo a um concerto em um teatro" },
  desfile: { src: desfile, alt: "Banda de música desfilando por uma rua de pedra" },
  jovens: { src: jovens, alt: "Crianças e jovens em uma oficina de música" },
  tuba: { src: tuba, alt: "Campânula dourada de uma tuba em detalhe" },
  acervo: { src: acervo, alt: "Pastas, relatórios e uma partitura antiga sobre uma mesa" },
} satisfies Record<string, Foto>;

export const instrumentos = {
  trompete: { src: trompete, alt: "Trompete dourado" },
  violino: { src: violino, alt: "Violino" },
  saxofone: { src: saxofone, alt: "Saxofone alto" },
  clarinete: { src: clarinete, alt: "Clarinete" },
  caixa: { src: caixa, alt: "Caixa clara com baquetas" },
  lira: { src: lira, alt: "Lira dourada" },
  trombone: { src: trombone, alt: "Trombone de vara" },
} satisfies Record<string, Foto>;

export type InstrumentoKey = keyof typeof instrumentos;
