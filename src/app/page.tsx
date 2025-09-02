import VideoPlayer from "@/components/videoPlayer";
import { Typography, Box } from "@mui/material";

export default function HomePage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Sports Highlights (Ad-Supported)
      </Typography>
      <VideoPlayer />
    </Box>
  );
}
