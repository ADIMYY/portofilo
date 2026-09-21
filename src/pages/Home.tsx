import { Box, Container, Typography, Grid, Paper, Button, Chip, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { GitHub as GitHubIcon, Email as EmailIcon, LinkedIn as LinkedInIcon } from '@mui/icons-material';
import usePageTitle from '../hooks/usePageTitle';
import { Link as RouterLink } from 'react-router-dom';

const skills = [
  {
    category: 'Backend Development',
    items: ['Node.js', 'Express.js', 'NestJS', 'MongoDB', 'RESTful APIs', 'JWT Authentication'],
  },
  {
    category: 'Programming Languages',
    items: ['JavaScript', 'TypeScript', 'C', 'C++', 'Python'],
  },
  {
    category: 'Core Competencies',
    items: ['System Design', 'Data Structures', 'Algorithms', 'Problem Solving', 'API Development', 'Database Design'],
  },
];

const highlights = [
  { number: '10+', label: 'Projects Completed' },
  { number: '1+', label: 'Years Experience' },
  { number: '5+', label: 'Technologies' },
  { number: '100%', label: 'Dedication' },
];

const Home = () => {
  usePageTitle('Home');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <Box sx={{ width: '100%', overflow: 'hidden' }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          sx={{
            minHeight: '90vh',
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 4,
            py: 6,
          }}
        >
          {/* Text Content */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h1"
              component={motion.h1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              sx={{
                color: 'primary.main',
                fontSize: { xs: '2.5rem', md: '4.5rem' },
                fontWeight: 700,
                mb: 2,
              }}
            >
              Hi, I'm Abdelrahman Ali
            </Typography>
            <Typography
              variant="h2"
              component={motion.h2}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              sx={{
                color: 'primary.main',
                fontSize: { xs: '1.5rem', md: '2.5rem' },
                fontWeight: 600,
                mb: 3,
              }}
            >
              Full-Stack Backend Developer
            </Typography>
            <Typography
              variant="body1"
              component={motion.p}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              sx={{
                maxWidth: '600px',
                color: 'secondary.main',
                fontSize: '1.1rem',
                lineHeight: 1.8,
                mb: 4,
              }}
            >
              I specialize in building robust, scalable backend systems and solving complex programming challenges. With deep expertise in Node.js, MongoDB, and TypeScript, I create efficient, maintainable solutions that drive business value.
            </Typography>

            {/* CTA Buttons */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              component={motion.div}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                component={RouterLink}
                to="/projects"
                variant="contained"
                sx={{
                  backgroundColor: 'primary.main',
                  color: 'background.default',
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                  '&:hover': {
                    backgroundColor: 'primary.main',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 10px 20px rgba(100, 255, 218, 0.2)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                View My Work
              </Button>
              <Button
                component={RouterLink}
                to="/contact"
                variant="outlined"
                sx={{
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                  '&:hover': {
                    borderColor: 'primary.main',
                    backgroundColor: 'rgba(100, 255, 218, 0.1)',
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Get In Touch
              </Button>
            </Stack>

            {/* Social Links */}
            <Stack
              direction="row"
              spacing={2}
              sx={{ mt: 6 }}
              component={motion.div}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                href="https://github.com/ADIMYY"
                target="_blank"
                startIcon={<GitHubIcon />}
                sx={{
                  color: 'secondary.main',
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                GitHub
              </Button>
              <Button
                href="https://linkedin.com/in/ADIMYY"
                target="_blank"
                startIcon={<LinkedInIcon />}
                sx={{
                  color: 'secondary.main',
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                LinkedIn
              </Button>
              <Button
                href="mailto:your.email@example.com"
                startIcon={<EmailIcon />}
                sx={{
                  color: 'secondary.main',
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                Email
              </Button>
            </Stack>
          </Box>

          {/* Profile Image */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            sx={{
              flex: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Box
              sx={{
                position: 'relative',
                width: { xs: '280px', md: '380px' },
                height: { xs: '280px', md: '380px' },
              }}
            >
              <Box
                component="img"
                src="https://res.cloudinary.com/dyd5lvwhc/image/upload/v1745571012/photo_2025-04-17_15-57-21_vbjuii.jpg"
                alt="Abdelrahman Ali"
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '20px',
                  boxShadow: '0 20px 40px rgba(100, 255, 218, 0.15)',
                  border: '2px solid',
                  borderColor: 'primary.main',
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* Highlights Section */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          sx={{
            py: 8,
            background: 'linear-gradient(135deg, rgba(100, 255, 218, 0.05), rgba(100, 255, 218, 0.02))',
            borderRadius: '15px',
            my: 8,
          }}
        >
          <Grid container spacing={3}>
            {highlights.map((highlight, index) => (
              <Grid item xs={6} sm={3} key={index}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography
                    variant="h3"
                    sx={{
                      color: 'primary.main',
                      fontSize: { xs: '2rem', md: '2.5rem' },
                      fontWeight: 700,
                    }}
                  >
                    {highlight.number}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'secondary.main',
                      mt: 1,
                    }}
                  >
                    {highlight.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Skills Section */}
        <Box
          component={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          sx={{ py: 8 }}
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
            Skills & Expertise
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'secondary.main',
              mb: 6,
              fontSize: '1.1rem',
              maxWidth: '600px',
            }}
          >
            A comprehensive toolkit built through years of development experience
          </Typography>

          <Grid container spacing={3}>
            {skills.map((skillGroup) => (
              <Grid item xs={12} md={4} key={skillGroup.category} component={motion.div} variants={itemVariants}>
                <Paper
                  sx={{
                    p: 4,
                    height: '100%',
                    backgroundColor: 'rgba(100, 255, 218, 0.05)',
                    border: '1px solid',
                    borderColor: 'rgba(100, 255, 218, 0.1)',
                    borderRadius: '12px',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      backgroundColor: 'rgba(100, 255, 218, 0.1)',
                      borderColor: 'primary.main',
                      boxShadow: '0 15px 30px rgba(100, 255, 218, 0.1)',
                    },
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      color: 'primary.main',
                      mb: 3,
                      fontSize: '1.5rem',
                      fontWeight: 700,
                    }}
                  >
                    {skillGroup.category}
                  </Typography>
                  <Stack spacing={1}>
                    {skillGroup.items.map((skill) => (
                      <Chip
                        key={skill}
                        label={skill}
                        sx={{
                          backgroundColor: 'rgba(100, 255, 218, 0.1)',
                          color: 'primary.main',
                          border: '1px solid rgba(100, 255, 218, 0.2)',
                          '&:hover': {
                            backgroundColor: 'rgba(100, 255, 218, 0.2)',
                          },
                        }}
                      />
                    ))}
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Call to Action Section */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          sx={{
            py: 12,
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(100, 255, 218, 0.1), rgba(100, 255, 218, 0.05))',
            borderRadius: '15px',
            my: 8,
          }}
        >
          <Typography
            variant="h2"
            sx={{
              color: 'primary.main',
              mb: 3,
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
            }}
          >
            Ready to Build Something Great?
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'secondary.main',
              mb: 5,
              fontSize: '1.1rem',
              maxWidth: '600px',
              mx: 'auto',
            }}
          >
            I'm always interested in exciting projects and collaborations. Let's connect and create amazing things together.
          </Typography>
          <Button
            component={RouterLink}
            to="/contact"
            variant="contained"
            size="large"
            sx={{
              backgroundColor: 'primary.main',
              color: 'background.default',
              px: 5,
              py: 2,
              fontSize: '1.1rem',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'primary.main',
                transform: 'translateY(-3px)',
                boxShadow: '0 15px 30px rgba(100, 255, 218, 0.2)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Start a Conversation
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Home; 