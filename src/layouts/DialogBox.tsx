import CloseIcon from "@mui/icons-material/Close";
import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";
import { TermsAndConditionsContent } from "../pages/TermsAndConditions";

interface DialogBoxProps {
  termsOpen: boolean;
  setTermsOpen: (open: boolean) => void;
}

function DialogBox({ termsOpen, setTermsOpen }: DialogBoxProps) {
  return (
    <Dialog
      open={termsOpen}
      onClose={() => setTermsOpen(false)}
      fullWidth
      maxWidth="md"
      scroll="paper"
      aria-labelledby="terms-dialog-title"
    >
      <DialogTitle
        id="terms-dialog-title"
        sx={{
          pr: 7,
          textAlign: "center",
          fontSize: { xs: "1.5rem", sm: "2rem" },
          fontWeight: 900,
          color: "#2c473c",
          backgroundColor: "#f3efe9",
        }}
      >
        Terms &amp; Conditions
        <IconButton
          aria-label="Close terms and conditions"
          onClick={() => setTermsOpen(false)}
          sx={{ position: "absolute", right: 12, top: 12, color: "#2c473c" }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers sx={{ backgroundColor: "#f8f4ef", p: { xs: 2, sm: 3 } }}>
        <TermsAndConditionsContent />
      </DialogContent>
    </Dialog>
  );
}

export default DialogBox;