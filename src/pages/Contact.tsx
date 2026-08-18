import { Container, Typography, Box, Paper, Grid, IconButton, Stack, Divider, TextField, Button } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import { useState } from 'react';
import usePageTitle from '../hooks/usePageTitle';

const Contact = () => {
  usePageTitle('Contact');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactMethods = [
    {
      icon: <EmailIcon sx={{ fontSize: 40 }} />,
      title: 'Email',
      value: 'abdoadimy@gmail.com',
      link: 'mailto:abdoadimy@gmail.com',
      description: 'Send me an email anytime',
    },
    {
      icon: <WhatsAppIcon sx={{ fontSize: 40 }} />,
      title: 'WhatsApp',
      value: '+20 (109) 985-8459',
      link: 'https://wa.me/201099858459',
      description: 'Quick message via WhatsApp',
    },
    {
      icon: <LinkedInIcon sx={{ fontSize: 40 }} />,
      title: 'LinkedIn',
      value: 'Abdelrahman Ali',
      link: 'https://linkedin.com/in/abdelrahman-ali-a63464246/',
      description: 'Connect on LinkedIn',
    },
    {
      icon: <GitHubIcon sx={{ fontSize: 40 }} />,
      title: 'GitHub',
      value: 'ADIMYY',
      link: 'https://github.com/ADIMYY',
      description: 'Check out my repositories',
    },
  ];

  return (
    <Box sx={{ width: '100%', overflow: 'hidden' }}>
      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Header */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          sx={{ textAlign: 'center', mb: 10 }}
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
            Get In Touch
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'secondary.main',
              fontSize: '1.1rem',
              maxWidth: '600px',
              mx: 'auto',
            }}
          >
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out—I'll get back to you as soon as possible!
          </Typography>
        </Box>

        {/* Contact Methods */}
        <Grid container spacing={3} sx={{ mb: 10 }}>
          {contactMethods.map((method, index) => (
            <Grid item xs={12} sm={6} md={3} key={index} component={motion.div} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}>
              <Paper
                component="a"
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  p: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  backgroundColor: 'rgba(100, 255, 218, 0.05)',
                  border: '1px solid',
                  borderColor: 'rgba(100, 255, 218, 0.1)',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease-in-out',
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor: 'rgba(100, 255, 218, 0.1)',
                    borderColor: 'primary.main',
                    transform: 'translateY(-8px)',
                    boxShadow: '0 15px 30px rgba(100, 255, 218, 0.1)',
                  },
                }}
              >
                <Box sx={{ color: 'primary.main', mb: 2 }}>{method.icon}</Box>
                <Typography
                  variant="h6"
                  sx={{
                    color: 'primary.main',
                    mb: 1,
                    fontWeight: 700,
                  }}
                >
                  {method.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'secondary.main',
                    mb: 1,
                    fontSize: '0.9rem',
                  }}
                >
                  {method.value}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: 'secondary.main',
                    opacity: 0.7,
                  }}
                >
                  {method.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 10, borderColor: 'rgba(100, 255, 218, 0.2)' }} />

        {/* Main CTA Section */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          sx={{
            py: 10,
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
              fontSize: { xs: '1.8rem', md: '2.5rem' },
              fontWeight: 700,
            }}
          >
            Let's Create Something Amazing Together
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'secondary.main',
              mb: 6,
              fontSize: '1.05rem',
              maxWidth: '700px',
              mx: 'auto',
            }}
          >
            Whether you have a question, a project idea, or just want to say hello, feel free to reach out. I'm always eager to collaborate and help bring ideas to life!
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              href="mailto:abdoadimy@gmail.com"
              variant="contained"
              size="large"
              startIcon={<EmailIcon />}
              sx={{
                backgroundColor: 'primary.main',
                color: 'background.default',
                px: 4,
                fontWeight: 600,
                fontSize: '1rem',
                '&:hover': {
                  backgroundColor: 'primary.main',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 15px 30px rgba(100, 255, 218, 0.2)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Send Email
            </Button>
            <Button
              href="https://wa.me/201099858459"
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              size="large"
              startIcon={<WhatsAppIcon />}
              sx={{
                borderColor: 'primary.main',
                color: 'primary.main',
                fontWeight: 600,
                fontSize: '1rem',
                '&:hover': {
                  borderColor: 'primary.main',
                  backgroundColor: 'rgba(100, 255, 218, 0.1)',
                },
              }}
            >
              WhatsApp
            </Button>
          </Stack>
        </Box>

        {/* Social Links */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          sx={{
            textAlign: 'center',
            mt: 10,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: 'secondary.main',
              mb: 3,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '2px',
              fontSize: '0.8rem',
            }}
          >
            Follow Me
          </Typography>
          <Stack direction="row" spacing={3} justifyContent="center">
            <IconButton
              href="https://github.com/ADIMYY"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: 'secondary.main',
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: 'primary.main',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <GitHubIcon sx={{ fontSize: 32 }} />
            </IconButton>
            <IconButton
              href="https://linkedin.com/in/abdelrahman-ali-a63464246/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: 'secondary.main',
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: 'primary.main',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <LinkedInIcon sx={{ fontSize: 32 }} />
            </IconButton>
            <IconButton
              href="https://wa.me/201099858459"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: 'secondary.main',
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: 'primary.main',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <WhatsAppIcon sx={{ fontSize: 32 }} />
            </IconButton>
          </Stack>
        </Box>

        {/* Footer Note */}
        <Box
          sx={{
            textAlign: 'center',
            mt: 8,
            pt: 4,
            borderTop: '1px solid',
            borderTopColor: 'rgba(100, 255, 218, 0.2)',
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: 'secondary.main',
              opacity: 0.7,
            }}
          >
            © 2024-2025 Abdelrahman Ali. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Contact; 