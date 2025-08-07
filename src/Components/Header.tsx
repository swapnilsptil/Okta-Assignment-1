import { ArrowBack } from "@mui/icons-material";
import { Box, IconButton, Typography, useTheme } from "@mui/material";

const Header = () => {
  const theme = useTheme();
  return (
    <Box
      className="flex items-center gap-2 mb-10 justify-center"
      mb={4}
      sx={{
        backgroundColor: theme.palette.background.paper,
        padding: theme.spacing(1, 0),
        borderBottom: "1px solid #EDEDEC",
      }}
      component="header"
      role="banner"
    >
      <Box className="max-w-[810px] flex items-center w-full">
        <IconButton
          aria-label="Go back"
          edge="start"
          size="small"
          sx={{ mr: 1 }}
        >
          <ArrowBack fontSize="small" />
        </IconButton>
        <Typography
          variant="subtitle1"
          className="!text-lg"
          sx={{ color: theme.palette.text.primary }}
          component="h1"
          tabIndex={0}
        >
          Your personal account
        </Typography>
      </Box>
    </Box>
  );
};

export default Header;
