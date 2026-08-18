import { Container, Typography, Grid, Card, CardContent, CardActions, Button, Box, Chip, Stack, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import usePageTitle from '../hooks/usePageTitle';

const projects = [
  {
    title: 'Tawaaf — Hajj & Umrah Companion App',
    description: 
      'A comprehensive mobile application designed to assist pilgrims during Hajj and Umrah. Features real-time guidance, prayer times, location-based services, file uploads, and email notifications.',
    category: 'Featured',
    featured: true,
    githubUrl: "https://github.com/ADIMYY/Tawaf",
    tech: ["Node.js", "MongoDB", "Express", "JWT", "Cloudinary", "Nodemailer"],
  },
  {
    title: 'E-commerce Platform',
    description:
      'Full-featured e-commerce platform with user authentication, product management, shopping cart, and payment integration. Includes admin dashboard for order and inventory management.',
    category: 'Full-Stack',
    githubUrl: 'https://github.com/ADIMYY/Node.js-E-commerce',
    tech: ['Node.js', 'MongoDB', 'Express', 'Stripe', 'JWT'],
  },
  {
    title: 'Library Management System',
    description:
      'A comprehensive library management system featuring book reservations, borrowing/returning functionality, user management, and detailed admin reports with analytics.',
    category: 'Backend',
    githubUrl: 'https://github.com/ADIMYY/Library-Management-System',
    tech: ['Node.js', 'MongoDB', 'Express', 'JWT', 'Authentication'],
  },
  {
    title: 'Natours - Tour Booking Application',
    description:
      'Tour booking application with user authentication, tour management, booking system, and secure payment processing. Features tour reviews and ratings system.',
    category: 'Full-Stack',
    githubUrl: 'https://github.com/ADIMYY/Natours',
    tech: ['Node.js', 'MongoDB', 'Express', 'JWT', 'Stripe'],
  },
  {
    title: 'Express To-Do App',
    description:
      'A powerful todo application with CRUD operations, user authentication, task categorization, and persistent storage. Clean and intuitive user interface.',
    category: 'Full-Stack',
    githubUrl: 'https://github.com/ADIMYY/Express-To-Do',
    tech: ['Express.js', 'MongoDB', 'EJS', 'Session Management'],
  },
  {
    title: 'Google Services Automation',
    description:
      'Advanced automation scripts for Google services using Google Apps Script. Streamlines workflow with Sheets API, Drive API, and OAuth2 authentication.',
    category: 'Automation',
    githubUrl: 'https://github.com/ADIMYY/Google_Script',
    tech: ['Google Apps Script', 'OAuth2', 'Google Sheets API', 'Google Drive API'],
  },
  {
    title: 'Weather API Service',
    description:
      'Real-time weather application with comprehensive weather data integration. Uses external APIs to provide accurate forecasts and weather analytics.',
    category: 'Backend',
    githubUrl: 'https://github.com/ADIMYY/Node.js-Weather-API',
    tech: ['Node.js', 'Express', 'API Integration', 'Data Processing'],
  },
];

const categories = ['All', 'Featured', 'Full-Stack', 'Backend', 'Automation'];

const Projects = () => {
  usePageTitle('Projects');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <Box sx={{ width: '100%', overflow: 'hidden' }}>
      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Header Section */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          sx={{ mb: 8 }}
        >
          <Typography
            variant="h2"
            sx={{
              color: 'primary.main',
              mb: 2,
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
            }}
          >
            Featured Projects
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'secondary.main',
              fontSize: '1.1rem',
              maxWidth: '600px',
            }}
          >
            A selection of production-ready projects showcasing my expertise in backend development, full-stack applications, and system design.
          </Typography>
        </Box>

        {/* Featured Project - Highlighted */}
        {projects.filter(p => p.featured).map((project, index) => (
          <Grid container spacing={4} sx={{ mb: 12 }} key={project.title}>
            <Grid item xs={12} component={motion.div} variants={itemVariants}>
              <Paper
                sx={{
                  p: 5,
                  background: 'linear-gradient(135deg, rgba(100, 255, 218, 0.1), rgba(100, 255, 218, 0.05))',
                  border: '2px solid',
                  borderColor: 'primary.main',
                  borderRadius: '15px',
                  overflow: 'hidden',
                }}
              >
                <Grid container spacing={4}>
                  <Grid item xs={12} md={8}>
                    <Typography
                      variant="h3"
                      sx={{
                        color: 'primary.main',
                        mb: 2,
                        fontSize: { xs: '1.8rem', md: '2.5rem' },
                        fontWeight: 700,
                      }}
                    >
                      ⭐ {project.title}
                    </Typography>
                    <Chip
                      label="Featured Project"
                      sx={{
                        backgroundColor: 'primary.main',
                        color: 'background.default',
                        mb: 3,
                        fontWeight: 600,
                      }}
                    />
                    <Typography
                      variant="body1"
                      sx={{
                        color: 'secondary.main',
                        fontSize: '1.1rem',
                        lineHeight: 1.8,
                        mb: 4,
                      }}
                    >
                      {project.description}
                    </Typography>
                    <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
                      <Button
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="contained"
                        startIcon={<GitHubIcon />}
                        sx={{
                          backgroundColor: 'primary.main',
                          color: 'background.default',
                          '&:hover': {
                            backgroundColor: 'primary.main',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 10px 20px rgba(100, 255, 218, 0.2)',
                          },
                          transition: 'all 0.3s ease',
                        }}
                      >
                        View Repository
                      </Button>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Stack spacing={2}>
                      <Typography
                        variant="h6"
                        sx={{
                          color: 'primary.main',
                          fontWeight: 700,
                        }}
                      >
                        Technologies Used
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {project.tech.map((tech) => (
                          <Chip
                            key={tech}
                            label={tech}
                            sx={{
                              backgroundColor: 'rgba(100, 255, 218, 0.15)',
                              color: 'primary.main',
                              border: '1px solid rgba(100, 255, 218, 0.3)',
                              fontWeight: 600,
                            }}
                          />
                        ))}
                      </Box>
                    </Stack>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
          </Grid>
        ))}

        {/* Other Projects Section */}
        <Box sx={{ mb: 2 }}>
          <Typography
            variant="h3"
            sx={{
              color: 'primary.main',
              mb: 6,
              fontSize: { xs: '1.8rem', md: '2.2rem' },
              fontWeight: 700,
            }}
          >
            More Projects
          </Typography>
        </Box>

        <Grid
          container
          spacing={4}
          component={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.filter(p => !p.featured).map((project, index) => (
            <Grid item xs={12} md={6} key={project.title} component={motion.div} variants={itemVariants}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: 'rgba(100, 255, 218, 0.02)',
                  border: '1px solid',
                  borderColor: 'rgba(100, 255, 218, 0.1)',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    borderColor: 'primary.main',
                    backgroundColor: 'rgba(100, 255, 218, 0.08)',
                    boxShadow: '0 15px 30px rgba(100, 255, 218, 0.1)',
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                    <Typography
                      variant="h5"
                      component="h2"
                      sx={{
                        color: 'primary.main',
                        fontWeight: 700,
                        flex: 1,
                      }}
                    >
                      {project.title}
                    </Typography>
                    <Chip
                      label={project.category}
                      size="small"
                      sx={{
                        backgroundColor: 'rgba(100, 255, 218, 0.15)',
                        color: 'primary.main',
                        ml: 1,
                      }}
                    />
                  </Stack>

                  <Typography
                    variant="body2"
                    sx={{
                      color: 'secondary.main',
                      mb: 3,
                      lineHeight: 1.7,
                      fontSize: '0.95rem',
                    }}
                  >
                    {project.description}
                  </Typography>

                  <Stack spacing={1}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'primary.main',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        fontSize: '0.7rem',
                        letterSpacing: '1px',
                      }}
                    >
                      Tech Stack
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {project.tech.map((tech) => (
                        <Chip
                          key={tech}
                          label={tech}
                          size="small"
                          sx={{
                            backgroundColor: 'rgba(100, 255, 218, 0.15)',
                            color: 'primary.main',
                            fontSize: '0.75rem',
                            height: '24px',
                          }}
                        />
                      ))}
                    </Box>
                  </Stack>
                </CardContent>

                <CardActions sx={{ pt: 0 }}>
                  <Button
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="small"
                    endIcon={<GitHubIcon />}
                    sx={{
                      color: 'primary.main',
                      fontWeight: 600,
                      '&:hover': {
                        color: 'secondary.main',
                        backgroundColor: 'rgba(100, 255, 218, 0.1)',
                      },
                    }}
                  >
                    View Code
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Projects; 