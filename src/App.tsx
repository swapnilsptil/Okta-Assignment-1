import { Box, ThemeProvider } from "@mui/material";
import { EmailData } from "./assets/data";

import Emails from "./app/Emails/Emails";
import EmailSettings from "./app/EmailSettings/EmailSettings";
import Header from "./Components/Header";
import theme from "./theme";

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <Box className="min-h-screen bg-[#FAFBFC] pb-20">
        <Header />
        <Box className="max-w-[810px] mx-auto pt-10">
          <Emails Emails={EmailData} />
          <EmailSettings EmailData={EmailData} />
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default App;
