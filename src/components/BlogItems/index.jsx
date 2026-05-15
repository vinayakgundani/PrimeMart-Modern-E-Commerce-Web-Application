import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { Link } from "react-router-dom";

function BlogItems({ image, title, description, link }) {
  return (
    <Card sx={{ maxWidth: 300, height: "100%" }}>
      <CardActionArea
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CardMedia
          component="img"
          image={image}
            className="blog-img"
          alt={title}
          sx={{ height: 180, objectFit: "cover" }}
        />

        <CardContent
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Typography sx={{ fontSize: "15px", fontWeight: 550, mb: 1 }}>
            <Link
              to={link}
              className="no-underline text-black hover:text-[#ff5252]"
            >
              {title}
            </Link>
          </Typography>

          <Typography className="blog-desc">
            {description}
          </Typography>

          <Link
            to={link}
            className="inline-flex items-center gap-1 mt-auto text-[14px] hover:text-[#ff5252] "
          >
            Read More <span>›</span>
          </Link>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}


export default BlogItems;
