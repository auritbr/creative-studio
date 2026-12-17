import { fotos, type Foto } from "./images";

export type Album = {
  id: string;
  titulo: string;
  ano: number;
  data?: string; // texto livre, ex.: "12 de outubro"
  fotos: Foto[];
  exemplo?: boolean;
};

// Álbuns de exemplo com imagens ilustrativas. Substitua pelos registros oficiais.
export const albuns: Album[] = [
  {
    id: "exemplo-concerto",
    titulo: "Álbum de exemplo — Concerto",
    ano: 2026,
    exemplo: true,
    fotos: [fotos.concerto, fotos.metais, fotos.saxofones, fotos.regencia, fotos.plateia, fotos.tuba, fotos.percussao, fotos.madeiras],
  },
  {
    id: "exemplo-oficinas",
    titulo: "Álbum de exemplo — Oficinas",
    ano: 2026,
    exemplo: true,
    fotos: [fotos.aula, fotos.jovens, fotos.partitura, fotos.instrumentos],
  },
  {
    id: "exemplo-praca",
    titulo: "Álbum de exemplo — Apresentação na praça",
    ano: 2025,
    exemplo: true,
    fotos: [fotos.praca, fotos.desfile, fotos.ensaio, fotos.metais, fotos.tuba, fotos.saxofones, fotos.concerto, fotos.plateia],
  },
];
