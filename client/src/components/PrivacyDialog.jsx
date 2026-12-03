import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Typography from '@mui/material/Typography';
import { site } from '../config/site.js';

/**
 * Resumen del aviso de privacidad para el contacto por WhatsApp.
 * ⚠ Es un texto base: debe revisarlo el cliente / su asesor legal
 *   (LFPDPPP) antes de publicarse.
 */
export default function PrivacyDialog({ open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} scroll="paper" maxWidth="sm" fullWidth aria-labelledby="privacy-title">
      <DialogTitle id="privacy-title">Aviso de privacidad</DialogTitle>
      <DialogContent dividers>
        <Typography variant="body2" paragraph>
          <strong>Responsable.</strong> {site.name} es responsable del tratamiento de los datos personales que nos
          compartes a través de este sitio.
        </Typography>
        <Typography variant="body2" paragraph>
          <strong>Datos que recabamos.</strong> Los datos que tú decidas compartirnos al escribirnos por WhatsApp, como
          tu nombre, empresa, teléfono, correo y los detalles de tu equipo o solicitud.
        </Typography>
        <Typography variant="body2" paragraph>
          <strong>Para qué los usamos.</strong> Únicamente para responder tu solicitud de cotización o información y dar
          seguimiento a nuestra comunicación contigo.
        </Typography>
        <Typography variant="body2" paragraph>
          <strong>Transferencias.</strong> No vendemos ni compartimos tus datos con terceros, salvo obligación legal.
        </Typography>
        <Typography variant="body2">
          <strong>Tus derechos.</strong> Puedes acceder, rectificar o cancelar tus datos, u oponerte a su uso, escribiendo
          a <a href={`mailto:${site.email}`}>{site.email}</a>.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="contained">
          Entendido
        </Button>
      </DialogActions>
    </Dialog>
  );
}
