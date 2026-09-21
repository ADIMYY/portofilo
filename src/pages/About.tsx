import { Container, Typography, Box, Paper, Button, Grid, Stack, Divider, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import { GitHub as GitHubIcon, LinkedIn as LinkedInIcon, Email as EmailIcon } from '@mui/icons-material';
import usePageTitle from '../hooks/usePageTitle';
import { Link as RouterLink } from 'react-router-dom';

const About = () => {
  usePageTitle('About');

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
      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Hero Section */}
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
            About Me
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'secondary.main',
              fontSize: '1.1rem',
              maxWidth: '700px',
            }}
          >
            Backend Developer passionate about building scalable systems and solving complex problems
          </Typography>
        </Box>

        {/* Main Content */}
        <Grid container spacing={6} sx={{ mb: 8 }}>
          {/* Profile Section */}
          <Grid item xs={12} md={4}>
            <Box
              component={motion.div}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Box
                component="img"
                src="https://res.cloudinary.com/dyd5lvwhc/image/upload/v1745571012/photo_2025-04-17_15-57-21_vbjuii.jpg"
                alt="Abdelrahman Ali"
                sx={{
                  width: '100%',
                  height: 'auto',
                  objectFit: 'cover',
                  borderRadius: '15px',
                  boxShadow: '0 20px 40px rgba(100, 255, 218, 0.15)',
                  border: '2px solid',
                  borderColor: 'primary.main',
                  mb: 4,
                }}
              />
              <Stack spacing={2}>
                <Button
                  component={RouterLink}
                  to="/contact"
                  variant="contained"
                  fullWidth
                  sx={{
                    backgroundColor: 'primary.main',
                    color: 'background.default',
                    py: 1.5,
                    fontWeight: 600,
                    '&:hover': {
                      backgroundColor: 'primary.main',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 10px 20px rgba(100, 255, 218, 0.2)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Get In Touch
                </Button>
                <Button
                  href="https://github.com/ADIMYY"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  fullWidth
                  startIcon={<GitHubIcon />}
                  sx={{
                    borderColor: 'primary.main',
                    color: 'primary.main',
                    '&:hover': {
                      borderColor: 'primary.main',
                      backgroundColor: 'rgba(100, 255, 218, 0.1)',
                    },
                  }}
                >
                  GitHub
                </Button>
              </Stack>
            </Box>
          </Grid>

          {/* Bio Section */}
          <Grid item xs={12} md={8}>
            <Box
              component={motion.div}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Typography
                variant="h3"
                sx={{
                  color: 'primary.main',
                  mb: 3,
                  fontSize: '2rem',
                  fontWeight: 700,
                }}
              >
                Full-Stack Backend Developer
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: 'secondary.main',
                  fontSize: '1.05rem',
                  lineHeight: 1.9,
                  mb: 3,
                }}
              >
                I'm a passionate backend developer with a strong foundation in computer science fundamentals and a proven track record of building scalable, efficient, and maintainable systems. With over year of hands-on experience, I specialize in crafting robust RESTful APIs and complex backend architectures.
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: 'secondary.main',
                  fontSize: '1.05rem',
                  lineHeight: 1.9,
                  mb: 3,
                }}
              >
                My expertise spans across Node.js, Express.js, MongoDB, and TypeScript. I'm deeply committed to writing clean, well-documented code and following industry best practices. I love tackling challenging problems and continuously learning new technologies to stay at the forefront of backend development.
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: 'secondary.main',
                  fontSize: '1.05rem',
                  lineHeight: 1.9,
                }}
              >
                When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects, and helping others grow their skills in programming and system design.
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 8, borderColor: 'rgba(100, 255, 218, 0.2)' }} />

        {/* Expertise Sections */}
        <Grid container spacing={4} sx={{ mb: 8 }}>
          {/* Technical Expertise */}
          <Grid item xs={12} md={6} component={motion.div} variants={itemVariants}>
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
                  backgroundColor: 'rgba(100, 255, 218, 0.08)',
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
                  fontSize: '1.8rem',
                  fontWeight: 700,
                }}
              >
                💻 Technical Expertise
              </Typography>
              <Stack spacing={2}>
                {[
                  'Backend Development with Node.js & Express.js',
                  'Database Design & Management (MongoDB)',
                  'RESTful API Development & Design',
                  'TypeScript & Modern JavaScript (ES6+)',
                  'Authentication & Authorization (JWT, OAuth2)',
                  'Database Optimization & Query Performance',
                ].map((skill, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                      }}
                    />
                    <Typography
                      sx={{
                        color: 'secondary.main',
                        fontSize: '0.95rem',
                      }}
                    >
                      {skill}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Grid>

          {/* Core Competencies */}
          <Grid item xs={12} md={6} component={motion.div} variants={itemVariants}>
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
                  backgroundColor: 'rgba(100, 255, 218, 0.08)',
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
                  fontSize: '1.8rem',
                  fontWeight: 700,
                }}
              >
                🎯 Core Competencies
              </Typography>
              <Stack spacing={2}>
                {[
                  'Problem-Solving & Analytical Thinking',
                  'Data Structures & Algorithms',
                  'System Design & Architecture',
                  'Code Quality & Best Practices',
                  'Testing & Debugging',
                  'Performance Optimization',
                ].map((skill, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                      }}
                    />
                    <Typography
                      sx={{
                        color: 'secondary.main',
                        fontSize: '0.95rem',
                      }}
                    >
                      {skill}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* Technologies */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          sx={{ mb: 8 }}
        >
          <Typography
            variant="h3"
            sx={{
              color: 'primary.main',
              mb: 3,
              fontSize: '1.8rem',
              fontWeight: 700,
            }}
          >
            🛠️ Tech Stack
          </Typography>
          <Grid container spacing={3}>
            {[
              { title: 'Languages', items: ['JavaScript', 'TypeScript', 'C', 'C++'] },
              { title: 'Backend', items: ['Node.js', 'Express.js', 'NestJS',] },
              { title: 'Databases', items: ['MongoDB', 'SQL', 'PostgreSQL'] },
              { title: 'Tools & Platforms', items: ['Git', 'GitHub', 'Postman', 'Cloudinary', 'Docker'] },
            ].map((category, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Paper
                  sx={{
                    p: 3,
                    backgroundColor: 'rgba(100, 255, 218, 0.05)',
                    border: '1px solid',
                    borderColor: 'rgba(100, 255, 218, 0.1)',
                    borderRadius: '12px',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      color: 'primary.main',
                      mb: 2,
                      fontWeight: 700,
                    }}
                  >
                    {category.title}
                  </Typography>
                  <Stack spacing={1}>
                    {category.items.map((item, i) => (
                      <Chip
                        key={i}
                        label={item}
                        size="small"
                        sx={{
                          backgroundColor: 'rgba(100, 255, 218, 0.15)',
                          color: 'primary.main',
                          border: '1px solid rgba(100, 255, 218, 0.2)',
                          justifyContent: 'flex-start',
                        }}
                      />
                    ))}
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* CTA Section */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          sx={{
            py: 8,
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(100, 255, 218, 0.1), rgba(100, 255, 218, 0.05))',
            borderRadius: '15px',
          }}
        >
          <Typography
            variant="h3"
            sx={{
              color: 'primary.main',
              mb: 3,
              fontSize: { xs: '1.8rem', md: '2.2rem' },
              fontWeight: 700,
            }}
          >
            Let's Work Together
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'secondary.main',
              mb: 5,
              fontSize: '1.05rem',
              maxWidth: '600px',
              mx: 'auto',
            }}
          >
            I'm always interested in exciting projects and collaborations. Feel free to reach out!
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              component={RouterLink}
              to="/contact"
              variant="contained"
              size="large"
              sx={{
                backgroundColor: 'primary.main',
                color: 'background.default',
                px: 4,
                fontWeight: 600,
                '&:hover': {
                  backgroundColor: 'primary.main',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 15px 30px rgba(100, 255, 218, 0.2)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Contact Me
            </Button>
            <Button
              href="https://github.com/ADIMYY"
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              size="large"
              startIcon={<GitHubIcon />}
              sx={{
                borderColor: 'primary.main',
                color: 'primary.main',
                fontWeight: 600,
                '&:hover': {
                  borderColor: 'primary.main',
                  backgroundColor: 'rgba(100, 255, 218, 0.1)',
                },
              }}
            >
              GitHub
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default About; 