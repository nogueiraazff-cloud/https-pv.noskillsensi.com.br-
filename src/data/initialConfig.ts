import { AppConfig } from '../types';

export const initialConfig: AppConfig = {
  accountName: 'noskill.sensi',
  verified: true,
  avatarUrl: 'https://i.imgur.com/bc3uR8j.jpg',
  category: 'Ferramenta para Gamers',
  followersCount: '47 mil',
  postsCount: '6',
  salesPageUrl: 'https://noskillsensi.com.br',
  onlineStatus: 'Online',
  videoEmbedUrl:
    'https://www.youtube.com/embed/KUp2B_1Bb4c?autoplay=1&loop=1&playlist=KUp2B_1Bb4c&controls=0&showinfo=0&rel=0&modestbranding=1',
  flow: [
    {
      message: 'Opa! Cansado de pinar tiro e ver os outros dar só capa?',
      delay: 1500,
      next: 1,
    },
    {
      message: 'Relaxa, a gente vai resolver isso. Primeiro, me fala aí, você joga em:',
      delay: 2000,
      options: [
        { text: 'Android', next: 2 },
        { text: 'iPhone', next: 2 },
      ],
    },
    {
      message:
        'Show! Se liga como o <strong>Aplicativo da Noskill</strong> funciona no seu celular. É assim que a sua mira vai ficar:',
      delay: 2200,
      next: 3,
    },
    {
      message: '',
      isVideo: true,
      videoUrl:
        'https://www.youtube.com/embed/KUp2B_1Bb4c?autoplay=1&loop=1&playlist=KUp2B_1Bb4c&controls=0&showinfo=0&rel=0&modestbranding=1',
      delay: 2800,
      next: 4,
    },
    {
      message:
        'E o mais importante: isso <strong>NÃO é hack</strong>. É um <strong>auxiliador de mira</strong> 100% seguro e anti-ban. A sua conta fica protegida.',
      delay: 3500,
      options: [{ text: 'Gostei! Como eu testo?', next: 5 }],
    },
    {
      message:
        'Criei uma simulação interativa do nosso painel para você mesmo mexer nas funções e sentir o poder. Clica aí para testar.',
      delay: 3000,
      options: [
        { text: 'TESTAR O PAINEL AGORA', action: 'redirect', highlight: true },
      ],
    },
  ],
};
