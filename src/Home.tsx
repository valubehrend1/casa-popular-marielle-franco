import { Box, Button, ButtonProps, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import React from 'react';
import { useTranslation } from 'react-i18next';
import Logo from './assets/logo.png';
import LanguageSwitcher from './LanguageSwitcher';

import BackgroundImage from './assets/fondo.png';

// Tipos para props personalizadas
interface TitleProps {
  size?: 'large' | 'medium';
}

type LinkButtonProps = ButtonProps<'a'>;

// Contenedor principal
const Container = styled(Box)(({ theme }) => ({
  backgroundImage: `url(${BackgroundImage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(2),
  position: 'relative',
  overflow: 'hidden',
}));

// Contenedor de contenido con responsive text-align
const Content = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  maxWidth: '64rem',
  zIndex: 1,
  [theme.breakpoints.down('md')]: {
    textAlign: 'center',
  },
}));

// Título con tipografía responsive
const Title = styled(Typography)<TitleProps>(({ theme, size }) => ({
  fontFamily: "'Open Sauce Sans Black', sans-serif",
  fontWeight: 600,
  color: 'white',
  marginBottom: theme.spacing(2),
  fontSize: size === 'large' ? '5rem' : '3.5rem',
  [theme.breakpoints.down('md')]: {
    fontSize: size === 'large' ? '3rem' : '2.5rem',
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: size === 'large' ? '2.5rem' : '2rem',
  },
}));

// Subtítulo con espaciado y tipografía
const Subtitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Open Sauce Sans Black', sans-serif",
  fontSize: '1rem',
  marginTop: '-10px',
  fontWeight: 200,
  color: '#FFFF',
  marginBottom: theme.spacing(6),
}));

// Componente resaltado para mensajes
const Highlight = styled(Box)(({ theme }) => ({
  backgroundColor: '#ff572a',
  color: 'white',
  fontFamily: 'Roboto, sans-serif',
  padding: theme.spacing(1, 2),
  display: 'inline-block',
  marginTop: '5px',
}));

// Imagen de logo con estilos responsivos
const ImgLogo = styled('img')(({ theme }) => ({
  width: '100%',
  maxWidth: 400,
  [theme.breakpoints.down('sm')]: {
    maxWidth: 300,
  },
}));

// Botón "Aportar" con estilos responsivos: se muestra en bloque para ocupar su propia línea
const DonateButton = styled(Button)<LinkButtonProps>(({ theme }) => ({
  display: 'block', // Forzamos nueva línea
  padding: '15px 30px',
  backgroundColor: '#ff572a',
  borderRadius: '40px',
  color: '#FFFF',
  fontWeight: 'bold',
  textTransform: 'capitalize',
  marginTop: theme.spacing(3),
  fontFamily: "'Open Sauce Sans Black', sans-serif",
  width: 'fit-content',
  textDecoration: 'none',
  '&:hover': {
    backgroundColor: '#f24d20ff',
  },
  [theme.breakpoints.down('md')]: {
    padding: '20px 30px',
    fontSize: '0.9rem',
    marginLeft: 'auto',
    marginRight: 'auto', // Centra el botón en mobile
    marginTop: '30px',
  },
}));

const Home: React.FC = () => {
  const { t } = useTranslation();
  const title = t('title', { defaultValue: '' });

  return (
    <Container>
      <LanguageSwitcher />

      <Content>
        <Box mb={4}>
          <ImgLogo src={Logo} alt='Logo' />
          <Subtitle variant='subtitle1'>{t('address')}</Subtitle>
        </Box>

        <Title variant='h2' size='large'>
          {title.split('\n').map((line, i) => (
            <React.Fragment key={i}>
              {line}
              <br />
            </React.Fragment>
          ))}
        </Title>

        <Highlight>
          <Typography variant='body2'>{t('highlight')}</Typography>
        </Highlight>

        <DonateButton
          as='a'
          href='https://spenden.twingle.de/bildung-von-unten-e-v/casa-popular-marielle-franco/tw689c2af51deac/page'
          target='_blank'
          rel='noopener noreferrer'
        >
          {t('donate')}
        </DonateButton>
      </Content>
    </Container>
  );
};

export default Home;
