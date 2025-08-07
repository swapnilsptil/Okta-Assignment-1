import { Box, Typography } from "@mui/material";
import theme from "../../theme";
import type { HeadingProps } from "../types/ui-types";

const Heading = ({ title = "", subTitle = "" }: HeadingProps) => {
  return (
    <Box ml={2} role="region" aria-labelledby="heading-title">
      <Typography
        id="heading-title"
        tabIndex={-1}
        variant="h5"
        fontWeight={600}
        className="mb-1"
        sx={{
          color: theme.palette.text.primary,
        }}
      >
        {title}
      </Typography>
      {subTitle && (
        <Typography
          variant="body2"
          sx={{ color: theme.palette.text.secondary, mb: 3 }}
          aria-describedby="heading-title"
        >
          {subTitle}
        </Typography>
      )}
    </Box>
  );
};

export default Heading;
