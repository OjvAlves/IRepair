import axios from 'axios';

// baseURL centralizada aqui: nenhum componente escreve a URL da API na mão
// (era um dos pontos de atenção da Semana 6 — a URL antiga apontava pra um
// lugar que nunca respondia de verdade).
//
// withCredentials: true é o que faz o Axios ANEXAR o cookie httpOnly em toda
// requisição. Sem essa linha, o navegador simplesmente não envia o cookie —
// mesmo que ele exista — e toda rota protegida devolveria 401.
export const api = axios.create({
  baseURL: 'http://localhost:3001',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});
