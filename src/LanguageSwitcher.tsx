import { MenuItem, Select } from '@mui/material';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  return (
    <Select
      value={i18n.language || 'es'}
      onChange={(e) => i18n.changeLanguage(e.target.value)}
      size='small'
      MenuProps={{
        disableScrollLock: true, // 🔥 CLAVE
      }}
      sx={{
        position: 'absolute',
        top: 20,
        right: 20,
        backgroundColor: 'white',
        borderRadius: '20px',
      }}
    >
      <MenuItem value='es'>ES</MenuItem>
      <MenuItem value='en'>EN</MenuItem>
      <MenuItem value='de'>DE</MenuItem>
      <MenuItem value='pt'>PT</MenuItem>
    </Select>
  );
};

export default LanguageSwitcher;
