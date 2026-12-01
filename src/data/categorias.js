import shows from "../assets/images/mascotes/rocky.png";
import cinema from "../assets/images/mascotes/cine.png";
import teatro from "../assets/images/mascotes/otto1.png";
import exposicoes from "../assets/images/mascotes/mona.png";
import jogos from "../assets/images/mascotes/pixel.png";
import festas from "../assets/images/mascotes/disco.png";
import gastronomia from "../assets/images/mascotes/tommy.png";

export const categorias = [
    { id: "shows", valorApi: "SHOW", nome: "Shows", imagem: shows, cores: ["#ffd900", "#6a3fa0"] },
    { id: "cinema", valorApi: "FILMES", nome: "Cinema", imagem: cinema, cores: ["#e2453c", "#2c3e8f"] },
    { id: "teatro", valorApi: "TEATRO", nome: "Teatro", imagem: teatro, cores: ["#f07a3a", "#2fa59b"] },
    { id: "exposicoes", valorApi: "EXPOSICAO", nome: "Exposições", imagem: exposicoes, cores: ["#f39a2e", "#4fb3e8"] },
    { id: "jogos", valorApi: "ESPORTES", nome: "Jogos", imagem: jogos, cores: ["#c6e04a", "#c0389a"] },
    { id: "festas", valorApi: "FESTA", nome: "Festas", imagem: festas, cores: ["#e6e6e6", "#8a8a8a"] },
    { id: "gastronomia", valorApi: "GASTRONOMIA", nome: "Gastronomia", imagem: gastronomia, cores: ["#ff6b5e", "#4cae4c"] },
];
